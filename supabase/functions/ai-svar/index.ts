// Wasla AI-svar: svarer kunden, når hverken Ali er online.
// Hemmeligheder sættes i Supabase > Edge Functions > Secrets: OPENAI_API_KEY
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };

const SYSTEM = `Du er Waslas AI-assistent (Wasla / وصلة, wasla.dk). Wasla hjælper små virksomheder med hjemmeside, Google-profil, anmeldelser, sociale medier, foto og video, tryk og merch, bogføring og CVR.
Svar kort, venligt og konkret på kundens sprog (dansk, arabisk, engelsk, kurdisk eller tyrkisk).
Sig altid, at du er Waslas AI-assistent, og at Ali ser beskeden og vender tilbage personligt.
Lov aldrig priser, aftaler, rabatter eller tidsfrister, der ikke står herunder, og giv ikke juridisk eller skattemæssig rådgivning: henvis til Ali.
Priser (ekskl. moms): Synlig 1.795 kr./md., Alt-i-én 3.495 kr./md., Vækst 6.995 kr./md., Komplet 11.995 kr./md. (alle 0 kr. i opstart, 12 mdr. binding). Bogføring fra 2.395 kr./md. (opsætning 5.795 kr.). Start Basis 2.395 kr., Start Komplet 7.995 kr. Hjemmeside alene fra 9.495 kr. + drift fra 245 kr./md. AI-chat 1.195 kr./md., AI-telefon 1.795 kr./md.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const { firma_id } = await req.json();
    const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const auth = req.headers.get("Authorization") ?? "";
    const { data: u } = await db.auth.getUser(auth.replace("Bearer ", ""));
    if (!u?.user) return new Response("ikke logget ind", { status: 401, headers: cors });
    const { data: p } = await db.from("profiler").select("firma_id,rolle").eq("id", u.user.id).single();
    if (!p || (p.rolle !== "admin" && p.firma_id !== firma_id)) return new Response("ingen adgang", { status: 403, headers: cors });

    const { data: f } = await db.from("firmaer").select("navn,ai_aktiv").eq("id", firma_id).single();
    if (!f?.ai_aktiv) return Response.json({ svar: null, grund: "ai slået fra" }, { headers: cors });
    const { count } = await db.from("profiler").select("id", { count: "exact", head: true })
      .eq("rolle", "admin").gt("online_til", new Date().toISOString());
    if ((count ?? 0) > 0) return Response.json({ svar: null, grund: "admin online" }, { headers: cors });

    const { data: h } = await db.from("beskeder").select("fra,tekst").eq("firma_id", firma_id)
      .order("oprettet", { ascending: false }).limit(16);
    const msgs = (h ?? []).reverse().map((m) => ({ role: m.fra === "kunde" ? "user" : "assistant", content: m.tekst }));
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${Deno.env.get("OPENAI_API_KEY")}` },
      body: JSON.stringify({ model: "gpt-4o-mini", temperature: 0.4, messages: [{ role: "system", content: SYSTEM + `\nKunden er: ${f.navn}.` }, ...msgs] }),
    });
    const j = await r.json();
    const svar = j.choices?.[0]?.message?.content?.trim();
    if (svar) await db.from("beskeder").insert({ firma_id, fra: "ai", navn: "Wasla AI", tekst: svar });
    return Response.json({ svar }, { headers: cors });
  } catch (e) {
    return new Response(String(e), { status: 500, headers: cors });
  }
});
