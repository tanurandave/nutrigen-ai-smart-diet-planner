import React, { useState, useEffect } from 'react';
import { supabase } from './services/supabaseClient';
import { generateDietPlan } from './services/geminiService';
import { DietForm } from './components/DietForm';
import { PlanDashboard } from './components/PlanDashboard';
import { LandingPage } from './components/LandingPage';
import { UserProfile, WeeklyPlan } from './types';
import { Utensils, LogOut, User, Moon, Sun } from 'lucide-react';
import { ThemeProvider, useTheme } from './context/ThemeContext';

// Inner App Content to use the Hook
const AppContent: React.FC = () => {
  const [session, setSession] = useState<any>(null);
  const [plan, setPlan] = useState<WeeklyPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<'form' | 'plan'>('form');
  const [hasStarted, setHasStarted] = useState(false);
  
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleGeneratePlan = async (profile: UserProfile) => {
    setLoading(true);
    setError(null);
    try {
      const generatedPlan = await generateDietPlan(profile);
      setPlan(generatedPlan);
      setView('plan');

      // Attempt to save to Supabase if logged in (optional feature now)
      if (session) {
        try {
          await supabase.from('saved_plans').insert({
            user_id: session.user.id,
            plan_data: generatedPlan,
            name: `Plan for ${profile.goal} - ${new Date().toLocaleDateString()}`
          });
        } catch (dbError) {
          console.warn("Could not save to database (table might be missing), but plan is generated.", dbError);
        }
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong generating the plan.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setPlan(null);
    setView('form');
    // We don't reset hasStarted, so they stay in the app view as guest
  };

  // Show Landing Page initially until user clicks Get Started
  if (!hasStarted) {
    return (
      <LandingPage 
        onGetStarted={() => setHasStarted(true)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 selection:bg-emerald-500 selection:text-white transition-colors duration-300">
      {/* Modern App Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/60 no-print transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center cursor-pointer group" onClick={() => setView('form')}>
              <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-2 rounded-xl mr-3 shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-800 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">NutriGen AI</span>
            </div>
            
            <div className="flex items-center space-x-6">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle Theme"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>

              {session ? (
                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800 p-1.5 pl-4 pr-1.5 rounded-full border border-slate-200 dark:border-slate-700">
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 hidden sm:block">
                    {session.user.email}
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-full bg-white dark:bg-slate-700 text-slate-500 dark:text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 shadow-sm border border-slate-200 dark:border-slate-600 transition-all duration-200"
                    title="Sign Out"
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-100/50 dark:bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-200/50 dark:border-slate-700/50">
                   <User size={14} />
                   <span>Guest Mode</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 px-6 py-4 rounded-xl mb-8 flex items-center shadow-sm">
            <span className="font-bold mr-2">Error:</span> {error}
          </div>
        )}

        {view === 'form' ? (
          <div className="space-y-10">
             <div className="text-center max-w-3xl mx-auto space-y-4">
                <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Create Your Perfect Meal Plan</h1>
                <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed font-medium">
                  Tell us about yourself, your goals, and what you like to eat. Our AI will craft a scientifically balanced weekly plan just for you.
                </p>
             </div>
             <DietForm onSubmit={handleGeneratePlan} isLoading={loading} />
          </div>
        ) : (
          plan && <PlanDashboard plan={plan} onReset={() => setView('form')} />
        )}
      </main>
      
      {/* Simple App Footer */}
      <footer className="mt-20 py-8 border-t border-slate-200 dark:border-slate-800 text-center text-slate-400 dark:text-slate-500 text-sm font-medium transition-colors">
         <p>&copy; {new Date().getFullYear()} NutriGen AI. Personalized nutrition powered by Gemini.</p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;