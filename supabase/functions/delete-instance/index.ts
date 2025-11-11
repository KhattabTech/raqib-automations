import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const evolutionApiUrl = Deno.env.get("EVOLUTION_API_URL");
    const evolutionApiKey = Deno.env.get("EVOLUTION_API_KEY");
    const n8nApiUrl = Deno.env.get("N8N_API_URL");
    const n8nApiToken = Deno.env.get("N8N_API_TOKEN");

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      throw new Error("Missing authorization header");
    }

    const supabase = createClient(supabaseUrl, supabaseKey);
    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      throw new Error("Unauthorized");
    }

    const { instance_key } = await req.json();

    if (!instance_key) {
      throw new Error("Missing instance_key");
    }

    // Get instance details
    const { data: instance, error: fetchError } = await supabase
      .from("instances")
      .select("*")
      .eq("instance_key", instance_key)
      .eq("user_id", user.id)
      .single();

    if (fetchError || !instance) {
      throw new Error("Instance not found");
    }

    // Delete from Evolution API
    if (evolutionApiUrl && evolutionApiKey) {
      console.log(`Deleting instance from Evolution API: ${instance_key}`);
      try {
        const deleteResponse = await fetch(`${evolutionApiUrl}/instance/delete/${instance_key}`, {
          method: "DELETE",
          headers: {
            "apikey": evolutionApiKey,
            "X-API-KEY": evolutionApiKey,
            "x-api-key": evolutionApiKey,
          },
        });

        if (!deleteResponse.ok) {
          console.error("Failed to delete from Evolution API:", await deleteResponse.text());
        }
      } catch (error) {
        console.error("Error deleting from Evolution API:", error);
      }
    }

    // Delete workflow from n8n
    if (n8nApiUrl && n8nApiToken && instance.workflow_id) {
      console.log(`Deleting workflow from n8n: ${instance.workflow_id}`);
      try {
        await fetch(`${n8nApiUrl}/workflows/${instance.workflow_id}`, {
          method: "DELETE",
          headers: {
            "X-N8N-API-KEY": n8nApiToken,
            "Content-Type": "application/json",
          },
        });
      } catch (error) {
        console.error("Error deleting from n8n:", error);
      }
    }

    // Delete from Supabase
    const { error: deleteError } = await supabase
      .from("instances")
      .delete()
      .eq("id", instance.id)
      .eq("user_id", user.id);

    if (deleteError) {
      throw deleteError;
    }

    return new Response(
      JSON.stringify({ success: true, message: "Instance deleted successfully" }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error: any) {
    console.error("Error in delete-instance function:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { 
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      }
    );
  }
});
