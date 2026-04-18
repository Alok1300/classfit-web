import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gcdxitgzvigtiivbwyqv.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdjZHhpdGd6dmlndGlpdmJ3eXF2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0MDc0NzksImV4cCI6MjA5MTk4MzQ3OX0.gZBCIfdL6HOHdVe5Fmz4xVkVrybv0f65gfyynEIcTqM';

const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: 'demo@fitai.com',
    password: 'DemoPassword123!',
  });

  if (error) {
    console.error("Sign in failed:", error.message);
  } else {
    console.log("Sign in successful! Access token:", data.session.access_token.substring(0, 10) + "...");
  }
}

main();
