import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ToggleBotRequest {
  instance_key: string;
  enabled: boolean;
}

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

    const { instance_key, enabled }: ToggleBotRequest = await req.json();
    
    if (!instance_key) {
      throw new Error('Instance key is required');
    }

    console.log(`${enabled ? 'Enabling' : 'Disabling'} bot for instance: ${instance_key}`);

    // Verify instance belongs to user
    const { data: instance, error: instanceError } = await supabase
      .from('instances')
      .select('*')
      .eq('instance_key', instance_key)
      .eq('user_id', user.id)
      .single();

    if (instanceError || !instance) {
      throw new Error('Instance not found or unauthorized');
    }

    // Update webhook status in Evolution API
    const updateWebhookResponse = await fetch(`${evolutionBaseUrl}/webhook/set/${instance_key}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${evolutionApiKey}`,
        'apikey': evolutionApiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url: instance.webhook_url,
        enabled: enabled,
        webhook_base64: true,
        webhook_by_events: true,
        events: ['MESSAGES_UPSERT'],
      }),
    });

    if (!updateWebhookResponse.ok) {
      const errorText = await updateWebhookResponse.text();
      console.error('Failed to update webhook:', errorText);
      throw new Error('Failed to update webhook status');
    }

    console.log(`Bot ${enabled ? 'enabled' : 'disabled'} successfully`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: `Bot ${enabled ? 'enabled' : 'disabled'} successfully`,
        enabled: enabled 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Toggle bot error:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
