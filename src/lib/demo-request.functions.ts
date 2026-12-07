import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";

import { demoRequestSchema } from "./demo-schema";
import type { Database } from "@/integrations/supabase/types";

export const submitDemoRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => demoRequestSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true as const, id: null };

    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    const url = process.env["SUPABASE_URL"];
    if (!key || !url) throw new Error("No pudimos enviar tu solicitud. Intentá nuevamente.");

    const supabase = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
            headers.delete("Authorization");
          }
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const { data: request, error } = await supabase
      .from("demo_requests")
      .insert({
        name: data.name,
        company: data.company,
        email: data.email,
        phone: data.phone,
        industry: data.industry,
        message: data.message,
        source: "landing",
      })
      .select("id")
      .single();

    if (error) {
      console.error("Demo request insert failed", error.message);
      throw new Error("No pudimos enviar tu solicitud. Intentá nuevamente o escribinos por WhatsApp.");
    }

    return { ok: true as const, id: request.id };
  });
