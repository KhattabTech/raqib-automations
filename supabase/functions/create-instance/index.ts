import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface CreateInstanceRequest {
  instance_name: string;
}

serve(async (req: Request) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const evolutionApiKey = Deno.env.get('EVOLUTION_API_KEY')!;
    const n8nApiToken = Deno.env.get('N8N_API_TOKEN')!;

    if (!evolutionApiKey) {
      throw new Error('EVOLUTION_API_KEY is not configured');
    }
    if (!n8nApiToken) {
      throw new Error('N8N_API_TOKEN is not configured');
    }
    console.log('Secrets present for external services');

    const evolutionBaseUrl = 'https://evo.raqib.cloud';
    const n8nBaseUrl = 'https://n8n.raqib.cloud';

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Get user from auth header
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('No authorization header');
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      throw new Error('Unauthorized');
    }

    const { instance_name }: CreateInstanceRequest = await req.json();
    console.log('Creating instance:', instance_name);

    if (!instance_name) {
      throw new Error('Instance name is required');
    }

    // Generate unique instance key
    const instance_key = `${instance_name.toLowerCase().replace(/\s+/g, '_')}_${crypto.randomUUID().split('-')[0]}`;
    
    // Generate unique webhook UUID
    const webhook_uuid = crypto.randomUUID();
    const webhook_url = `${n8nBaseUrl}/webhook/${webhook_uuid}`;

    console.log('Instance key:', instance_key);
    console.log('Webhook URL:', webhook_url);

    // Step 1: Duplicate workflow in n8n
    console.log('Step 1: Duplicating workflow in n8n...');
    
    // First, get the original workflow (ID for "Full ChatBot WA Plus V2")
    const getWorkflowResponse = await fetch(`${n8nBaseUrl}/api/v1/workflows`, {
      method: 'GET',
      headers: {
        'X-N8N-API-KEY': n8nApiToken,
        'Content-Type': 'application/json',
      },
    });

    if (!getWorkflowResponse.ok) {
      throw new Error(`Failed to get workflows: ${await getWorkflowResponse.text()}`);
    }

    const workflows = await getWorkflowResponse.json();
    const originalWorkflow = workflows.data.find((w: any) => w.name === 'Full ChatBot WA Plus V2');
    
    if (!originalWorkflow) {
      throw new Error('Original workflow "Full ChatBot WA Plus V2" not found');
    }

    console.log('Original workflow found:', originalWorkflow.id);

    // Get full workflow details
    const workflowDetailsResponse = await fetch(`${n8nBaseUrl}/api/v1/workflows/${originalWorkflow.id}`, {
      method: 'GET',
      headers: {
        'X-N8N-API-KEY': n8nApiToken,
        'Content-Type': 'application/json',
      },
    });

    if (!workflowDetailsResponse.ok) {
      throw new Error(`Failed to get workflow details: ${await workflowDetailsResponse.text()}`);
    }

    const workflowDetails = await workflowDetailsResponse.json();
    console.log('Workflow details retrieved:', JSON.stringify(workflowDetails).substring(0, 200));

    // The response might be wrapped in 'data' or be the workflow directly
    const workflowData = workflowDetails.data || workflowDetails;
    
    if (!workflowData.nodes) {
      console.error('No nodes found in workflow:', workflowData);
      throw new Error('Invalid workflow structure: nodes not found');
    }

    // Create new workflow with ONLY the required properties for n8n API
    const newWorkflow = {
      name: instance_name,
      nodes: workflowData.nodes.map((node: any) => {
        // Update webhook nodes with new UUID
        if (node.type === 'n8n-nodes-base.webhook') {
          return {
            ...node,
            parameters: {
              ...node.parameters,
              path: webhook_uuid,
            },
          };
        }
        // Update Evolution API instance key in relevant nodes
        if (node.parameters?.instance_key) {
          return {
            ...node,
            parameters: {
              ...node.parameters,
              instance_key: instance_key,
            },
          };
        }
        return node;
      }),
      connections: workflowData.connections || {},
      settings: workflowData.settings || {},
      staticData: workflowData.staticData || null,
    };

    let createdWorkflowId: string | null = null;
    const createWorkflowResponse = await fetch(`${n8nBaseUrl}/api/v1/workflows`, {
      method: 'POST',
      headers: {
        'X-N8N-API-KEY': n8nApiToken,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newWorkflow),
    });

    if (!createWorkflowResponse.ok) {
      throw new Error(`Failed to create workflow: ${await createWorkflowResponse.text()}`);
    }

    const createdWorkflow = await createWorkflowResponse.json();
    const createdWorkflowData = createdWorkflow.data || createdWorkflow;
    createdWorkflowId = createdWorkflowData?.id ?? null;
    if (!createdWorkflowId) {
      throw new Error(`Failed to parse created workflow id: ${JSON.stringify(createdWorkflow).slice(0, 300)}`);
    }
    console.log('New workflow created:', createdWorkflowId);

    // Step 2: Create instance in Evolution API
    console.log('Step 2: Creating instance in Evolution API...');
    
    const createInstanceResponse = await fetch(`${evolutionBaseUrl}/instance/create`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${evolutionApiKey}`,
        'apikey': evolutionApiKey,
        'X-API-KEY': evolutionApiKey,
        'x-api-key': evolutionApiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        instanceName: instance_key,
        qrcode: true,
        integration: "WHATSAPP-BAILEYS",
      }),
    });

    if (!createInstanceResponse.ok) {
       if (createdWorkflowId) {
         await fetch(`${n8nBaseUrl}/api/v1/workflows/${createdWorkflowId}`, {
           method: 'DELETE',
           headers: { 'X-N8N-API-KEY': n8nApiToken },
         });
       }
       const errText = await createInstanceResponse.text();
       console.error('Evolution create failed:', createInstanceResponse.status, errText);
       let details: unknown = errText;
       try { details = JSON.parse(errText); } catch {}
       return new Response(
         JSON.stringify({ success: false, error: 'Evolution create failed', details }),
         { status: createInstanceResponse.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
       );
     }

    const evolutionInstance = await createInstanceResponse.json();
    console.log('Evolution instance created');

    // Step 3: Update webhook in Evolution API
    console.log('Step 3: Updating webhook in Evolution API...');
    
    const updateWebhookResponse = await fetch(`${evolutionBaseUrl}/webhook/set/${instance_key}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${evolutionApiKey}`,
        'apikey': evolutionApiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url: webhook_url,
        webhook_by_events: true,
        events: [
          'MESSAGES_UPSERT',
          'MESSAGES_UPDATE',
          'CONNECTION_UPDATE',
          'QRCODE_UPDATED'
        ],
      }),
    });

    if (!updateWebhookResponse.ok) {
      console.error('Failed to update webhook, but continuing...');
    }

    console.log('Webhook updated');

    // Step 4: Create n8n Integration in Evolution API
    console.log('Step 4: Creating n8n Integration in Evolution API...');
    
    const integrationPayload = {
      enabled: true,
      integration: "N8N",
      number: instance_key,
      url: webhook_url,
      events: ["MESSAGES_UPSERT", "MESSAGES_UPDATE", "MESSAGES_DELETE", "SEND_MESSAGE"],
      triggerType: "all",
      triggerOperator: "contains",
      triggerValue: "",
      expireIn: 0,
      keywordFinish: "تم ايقاف الرد الالي",
      delayMessage: 0,
      unknownMessage: "Listening from me",
      listeningFromMe: true,
      stopBotFromMe: true,
      keepOpen: true,
      debounceTime: 0,
      ignoreJids: []
    };

    console.log('Integration payload:', JSON.stringify(integrationPayload, null, 2));

    const integrationResponse = await fetch(`${evolutionBaseUrl}/chatbot/set/${instance_key}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${evolutionApiKey}`,
        "apikey": evolutionApiKey,
        "X-API-KEY": evolutionApiKey,
        "x-api-key": evolutionApiKey,
      },
      body: JSON.stringify(integrationPayload),
    });

    if (!integrationResponse.ok) {
      const integrationError = await integrationResponse.text();
      console.error("Evolution integration failed:", integrationResponse.status, integrationError);
      // Clean up: delete the created workflow
      if (createdWorkflowId) {
        try {
          await fetch(`${n8nBaseUrl}/api/v1/workflows/${createdWorkflowId}`, {
            method: "DELETE",
            headers: { "X-N8N-API-KEY": n8nApiToken },
          });
        } catch (cleanupError) {
          console.error("Failed to cleanup workflow:", cleanupError);
        }
      }
      let integrationDetails: unknown = integrationError;
      try { integrationDetails = JSON.parse(integrationError); } catch {}
      return new Response(
        JSON.stringify({ success: false, error: "Evolution integration failed", details: integrationDetails }),
        { status: integrationResponse.status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const integrationResult = await integrationResponse.json();
    console.log('Evolution integration created:', integrationResult);

    // Step 5: Save to Supabase
    console.log('Step 5: Saving to Supabase...');
    
    const { data: instanceData, error: dbError } = await supabase
      .from('instances')
      .insert({
        user_id: user.id,
        instance_name: instance_name,
        instance_key: instance_key,
         webhook_url: webhook_url,
         workflow_id: createdWorkflowId,
         workflow_name: instance_name,
        status: 'pending',
        qr_code: evolutionInstance.qrcode?.base64 || null,
      })
      .select()
      .single();

    if (dbError) {
      console.error('Database error:', dbError);
      throw dbError;
    }

    console.log('Instance saved to database:', instanceData.id);

    return new Response(
      JSON.stringify({
        success: true,
        data: instanceData,
        message: 'Instance created successfully',
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error: any) {
    console.error('Error in create-instance function:', error);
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