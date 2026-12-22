const CONFIG = {
  SUPABASE_URL: "https://abcdefgh.supabase.co",
  SUPABASE_KEY: "COLLE_ICI_LA_CLE_ANON",   // clé "anon public" seulement
  WHATSAPP: "212600000000",                // ton numéro, sans + ni 0
  INSTAGRAM: "zelvya"
};
const db = supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY);
const $ = s => document.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
