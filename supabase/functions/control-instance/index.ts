import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ControlInstanceRequest {
  instance_key: string;
  action: 'start' | 'stop' | 'restart' | 'logout' | 'connect' | 'enable_webhook' | 'disable_webhook';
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

    const { instance_key, action }: ControlInstanceRequest = await req.json();

    if (!instance_key || !action) {
      throw new Error('Instance key and action are required');
    }

    console.log(`${action} action for instance:`, instance_key);

    let endpoint = '';
    let method = 'POST';
    let body: any = undefined;

    switch (action) {
      case 'start':
        endpoint = `${evolutionBaseUrl}/instance/connect/${instance_key}`;
        break;
      case 'stop':
        endpoint = `${evolutionBaseUrl}/instance/logout/${instance_key}`;
        break;
      case 'restart':
        endpoint = `${evolutionBaseUrl}/instance/restart/${instance_key}`;
        break;
      case 'logout':
        endpoint = `${evolutionBaseUrl}/instance/logout/${instance_key}`;
        break;
      case 'connect':
        endpoint = `${evolutionBaseUrl}/instance/connect/${instance_key}`;
        break;
      case 'enable_webhook':
        endpoint = `${evolutionBaseUrl}/webhook/set/${instance_key}`;
        body = { enabled: true };
        break;
      case 'disable_webhook':
        endpoint = `${evolutionBaseUrl}/webhook/set/${instance_key}`;
        body = { enabled: false };
        break;
      default:
        throw new Error('Invalid action');
    }

    const response = await fetch(endpoint, {
      method,
      headers: {
        'Authorization': `Bearer ${evolutionApiKey}`,
        'apikey': evolutionApiKey,
        'X-API-KEY': evolutionApiKey,
        'x-api-key': evolutionApiKey,
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Evolution API error:', response.status, errText);
      throw new Error(`Failed to ${action} instance: ${errText}`);
    }

    const result = await response.json();
    console.log(`${action} successful:`, result);

    // Update instance status in database
    let newStatus = 'pending';
    if (action === 'start' || action === 'connect') {
      newStatus = 'connecting';
    } else if (action === 'stop' || action === 'logout') {
      newStatus = 'disconnected';
    }

    await supabase
      .from('instances')
      .update({ status: newStatus })
      .eq('instance_key', instance_key)
      .eq('user_id', user.id);

    return new Response(
      JSON.stringify({
        success: true,
        message: `Instance ${action} successful`,
        data: result,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error: any) {
    console.error('Error in control-instance function:', error);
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
