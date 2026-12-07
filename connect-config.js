/* Public client configuration only. Firebase web config and Supabase anon key are not server secrets.
   Fill values from your own Firebase and Supabase projects. NEVER place service-role keys,
   Firebase service-account private keys, or SUPABASE_JWT_SECRET in this file. */
window.REBEL_CONNECT_CONFIG = {
  firebase: {
    apiKey: "REPLACE_WITH_FIREBASE_WEB_API_KEY",
    authDomain: "REPLACE_WITH_PROJECT_ID.firebaseapp.com",
    projectId: "REPLACE_WITH_PROJECT_ID",
    appId: "REPLACE_WITH_FIREBASE_APP_ID"
  },
  supabaseUrl: "https://REPLACE_WITH_PROJECT_ID.supabase.co",
  supabaseAnonKey: "REPLACE_WITH_SUPABASE_ANON_KEY",
  connectFunctionUrl: "https://REPLACE_WITH_PROJECT_ID.supabase.co/functions/v1/connect-auth"
};
