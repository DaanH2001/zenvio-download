// Zenvio web - configuratie.
// Laat supabaseUrl en supabaseAnonKey leeg om Zenvio volledig lokaal te gebruiken (alleen profielen, geen inloggen).
// Online accounts: maak een gratis Supabase-project, voer supabase/schema.sql uit in de SQL Editor en kopieer
// bij Project Settings > API de Project URL en de anon public key hieronder.
// Er zitten bewust geen sleutels van andere diensten in: een OpenSubtitles-sleutel vult de gebruiker zelf in bij Instellingen.
window.ZENVIO_CONFIG = {
  supabaseUrl: "https://hdkqdjgnxxpjqbodlfys.supabase.co",
  supabaseAnonKey: "sb_publishable_z_zeO53MDLhSlGUUz8mlTw_ouWsDAz0",
};
