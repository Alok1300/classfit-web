import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gcdxitgzvigtiivbwyqv.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdjZHhpdGd6dmlndGlpdmJ3eXF2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0MDc0NzksImV4cCI6MjA5MTk4MzQ3OX0.gZBCIfdL6HOHdVe5Fmz4xVkVrybv0f65gfyynEIcTqM';

const supabase = createClient(supabaseUrl, supabaseKey);

async function main() {
  console.log("Attempting to create test user demo@fitai.com...");
  const { data, error } = await supabase.auth.signUp({
    email: 'demo@fitai.com',
    password: 'DemoPassword123!',
    options: {
      data: {
        full_name: 'Demo User',
      }
    }
  });

  if (error) {
    console.error("Error creating user:", error.message);
  } else {
    console.log("Success! User response:", data.user ? "User created" : "No user returned (might already exist)");
    if (data.session) {
      console.log("Session created (email confirmation is likely disabled).");
    } else {
      console.log("No session. Email confirmation might be enabled, or user already exists.");
    }
  }
}

main();
