const CONFIG = {
  SUPABASE_URL: "https://ejacszfjttrtljgiyquz.supabase.co",
  SUPABASE_KEY: "sb_publishable_51klldp-GGXh2qVAiF4HLA_A_Pd4Urh",   // clé "anon public" seulement
  WHATSAPP: "212619966699",                // ton numéro, sans + ni 0
  INSTAGRAM: "zelvya_clothes"
};
const db = supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY);
const $ = s => document.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
