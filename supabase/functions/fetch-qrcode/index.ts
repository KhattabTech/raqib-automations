import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const evolutionApiKey = Deno.env.get('EVOLUTION_API_KEY')!;

    if (!evolutionApiKey) {
      throw new Error('EVOLUTION_API_KEY is not configured');
    }

    const evolutionBaseUrl = 'https://evo.raqib.cloud';
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('No authorization header');
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      throw new Error('Unauthorized');
    }

    const { instance_key } = await req.json();

    if (!instance_key) {
      throw new Error('Instance key is required');
    }

    console.log('Fetching QR code for instance:', instance_key);

    const response = await fetch(`${evolutionBaseUrl}/instance/connect/${instance_key}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${evolutionApiKey}`,
        'apikey': evolutionApiKey,
        'X-API-KEY': evolutionApiKey,
        'x-api-key': evolutionApiKey,
      },
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Evolution API error:', response.status, errText);
      throw new Error(`Failed to fetch QR code: ${errText}`);
    }

    const result = await response.json();
    console.log('QR code fetched successfully');

    return new Response(
      JSON.stringify({
        success: true,
        data: result,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error: any) {
    console.error('Error in fetch-qrcode function:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
