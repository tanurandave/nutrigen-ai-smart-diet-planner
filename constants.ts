// Supabase Configuration
// Note: In a production environment, these should be environment variables.
export const SUPABASE_URL = 'https://dybarvjhwpfvwokgornc.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR5YmFydmpod3Bmdndva2dvcm5jIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ1ODkyNTksImV4cCI6MjA4MDE2NTI1OX0.RqX0kaZ36XwmToETXug3JEuT4WWmC-H61Jjgo1KMh-0';

export const DIET_TYPES = ['Balanced', 'Keto', 'Vegan', 'Vegetarian', 'Paleo', 'Low-Carb', 'Mediterranean'];
export const GOAL_TYPES = ['Lose Weight', 'Build Muscle', 'Maintain Weight', 'Improve Energy'];
export const ALLERGIES = ['None', 'Nuts', 'Dairy', 'Gluten', 'Shellfish', 'Soy', 'Eggs'];
export const CUISINES = ['Any', 'Italian', 'Mexican', 'Indian', 'Asian', 'Mediterranean', 'American'];

// Mock user for "Guest" mode if Supabase fails or for demo purposes
export const DEMO_USER_ID = 'demo-user-123';
