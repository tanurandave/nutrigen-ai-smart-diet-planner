import React, { useState } from 'react';
import { UserProfile } from '../types';
import { DIET_TYPES, GOAL_TYPES, ALLERGIES, CUISINES } from '../constants';
import { ChevronRight, ChevronLeft, Sparkles, User, Activity, Target, Utensils, AlertCircle, Dumbbell, Flame, Battery, Scale } from 'lucide-react';

interface DietFormProps {
  onSubmit: (profile: UserProfile) => void;
  isLoading: boolean;
}

const INITIAL_PROFILE: UserProfile = {
  age: 25,
  gender: 'Male',
  height: 175,
  weight: 75,
  activityLevel: 'Moderate',
  goal: GOAL_TYPES[0],
  dietType: DIET_TYPES[0],
  allergies: [],
  cuisinePreference: 'Any',
};

// Helper components for UI
const SelectionCard = ({ selected, onClick, title, icon: Icon, description }: any) => (
  <div 
    onClick={onClick}
    className={`relative p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer flex flex-col items-center text-center space-y-2 hover:border-emerald-200 dark:hover:border-emerald-700 hover:bg-emerald-50/30 dark:hover:bg-emerald-900/20 ${
      selected 
      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 shadow-md ring-1 ring-emerald-500/50' 
      : 'border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 hover:shadow-sm'
    }`}
  >
    <div className={`p-3 rounded-full ${selected ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>
      <Icon size={24} />
    </div>
    <div>
      <h3 className={`font-semibold text-sm ${selected ? 'text-emerald-900 dark:text-emerald-300' : 'text-slate-700 dark:text-slate-200'}`}>{title}</h3>
      {description && <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{description}</p>}
    </div>
    {selected && (
      <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-500"></div>
    )}
  </div>
);

const StepIndicator = ({ step, currentStep }: { step: number, currentStep: number }) => (
  <div className={`flex items-center space-x-2 ${step === currentStep ? 'text-emerald-600 dark:text-emerald-400 font-bold' : step < currentStep ? 'text-emerald-600 dark:text-emerald-500' : 'text-slate-400 dark:text-slate-600'}`}>
    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm border-2 ${
      step === currentStep ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' : 
      step < currentStep ? 'border-emerald-500 bg-emerald-500 text-white' : 
      'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
    }`}>
      {step < currentStep ? '✓' : step}
    </div>
    <span className="hidden sm:inline text-sm">
      {step === 1 && "Profile"}
      {step === 2 && "Goals"}
      {step === 3 && "Prefs"}
    </span>
  </div>
);

export const DietForm: React.FC<DietFormProps> = ({ onSubmit, isLoading }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);

  const updateProfile = (field: keyof UserProfile, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const toggleAllergy = (allergy: string) => {
    setProfile(prev => {
      if (allergy === 'None') return { ...prev, allergies: ['None'] };
      const current = prev.allergies.filter(a => a !== 'None');
      if (current.includes(allergy)) {
        return { ...prev, allergies: current.filter(a => a !== allergy) };
      } else {
        return { ...prev, allergies: [...current, allergy] };
      }
    });
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  // Goal Icons Mapping
  const getGoalIcon = (goal: string) => {
    if (goal.includes('Lose')) return Scale;
    if (goal.includes('Muscle')) return Dumbbell;
    if (goal.includes('Energy')) return Battery;
    return Flame;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 flex justify-center space-x-8 sm:space-x-12">
        <StepIndicator step={1} currentStep={step} />
        <div className="h-px w-8 sm:w-16 bg-slate-200 dark:bg-slate-700 self-center"></div>
        <StepIndicator step={2} currentStep={step} />
        <div className="h-px w-8 sm:w-16 bg-slate-200 dark:bg-slate-700 self-center"></div>
        <StepIndicator step={3} currentStep={step} />
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden relative min-h-[500px] flex flex-col transition-colors">
        {/* Top Gradient Line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-600"></div>

        <div className="p-8 md:p-12 flex-1 flex flex-col">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              {step === 1 && "Let's start with the basics"}
              {step === 2 && "What are your goals?"}
              {step === 3 && "Any dietary preferences?"}
            </h2>
            <p className="text-slate-500 dark:text-slate-400">
              {step === 1 && "We need this to calculate your base metabolic rate."}
              {step === 2 && "This helps us tailor the macro-nutrient ratios for you."}
              {step === 3 && "We'll exclude ingredients you can't or won't eat."}
            </p>
          </div>

          <div className="flex-1">
            {step === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fadeIn">
                <div className="space-y-6">
                  <div>
                     <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 ml-1">Gender</label>
                     <div className="grid grid-cols-3 gap-3">
                        {['Male', 'Female', 'Other'].map(g => (
                          <button
                            key={g}
                            onClick={() => updateProfile('gender', g)}
                            className={`py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                              profile.gender === g 
                              ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400' 
                              : 'border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-750'
                            }`}
                          >
                            {g}
                          </button>
                        ))}
                     </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 ml-1">Age</label>
                    <div className="relative">
                      <User className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                      <input
                        type="number"
                        value={profile.age}
                        onChange={(e) => updateProfile('age', Number(e.target.value))}
                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl focus:border-emerald-500 dark:focus:border-emerald-500 focus:bg-white dark:focus:bg-slate-900 outline-none transition-colors text-slate-900 dark:text-white font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 ml-1">Height (cm)</label>
                    <div className="relative">
                      <Activity className="absolute left-4 top-3.5 text-slate-400 w-5 h-5 transform rotate-90" />
                      <input
                        type="number"
                        value={profile.height}
                        onChange={(e) => updateProfile('height', Number(e.target.value))}
                         className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl focus:border-emerald-500 dark:focus:border-emerald-500 focus:bg-white dark:focus:bg-slate-900 outline-none transition-colors text-slate-900 dark:text-white font-medium"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 ml-1">Weight (kg)</label>
                    <div className="relative">
                      <Scale className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                      <input
                        type="number"
                        value={profile.weight}
                        onChange={(e) => updateProfile('weight', Number(e.target.value))}
                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl focus:border-emerald-500 dark:focus:border-emerald-500 focus:bg-white dark:focus:bg-slate-900 outline-none transition-colors text-slate-900 dark:text-white font-medium"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8 animate-fadeIn">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4 ml-1">I want to...</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {GOAL_TYPES.map(g => (
                       <SelectionCard 
                          key={g} 
                          selected={profile.goal === g}
                          onClick={() => updateProfile('goal', g)}
                          title={g}
                          icon={getGoalIcon(g)}
                       />
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4 ml-1">My Activity Level</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                     {[
                        { val: 'Sedentary', desc: 'Desk job, little exercise' },
                        { val: 'Light', desc: '1-3 days/week exercise' },
                        { val: 'Moderate', desc: '3-5 days/week exercise' },
                        { val: 'Active', desc: '6-7 days/week exercise' },
                        { val: 'Very Active', desc: 'Physical job + training' }
                     ].map((level) => (
                        <div 
                          key={level.val}
                          onClick={() => updateProfile('activityLevel', level.val)}
                          className={`flex items-center p-3 rounded-xl border-2 cursor-pointer transition-all ${
                            profile.activityLevel === level.val
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                            : 'border-slate-100 dark:border-slate-700 hover:border-slate-200 dark:hover:border-slate-600'
                          }`}
                        >
                            <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${
                                profile.activityLevel === level.val ? 'border-emerald-500' : 'border-slate-300 dark:border-slate-600'
                            }`}>
                                {profile.activityLevel === level.val && <div className="w-2 h-2 rounded-full bg-emerald-500" />}
                            </div>
                            <div>
                                <div className={`font-medium ${profile.activityLevel === level.val ? 'text-emerald-900 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-300'}`}>{level.val}</div>
                                <div className="text-xs text-slate-500 dark:text-slate-400">{level.desc}</div>
                            </div>
                        </div>
                     ))}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8 animate-fadeIn">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4 ml-1">Diet Type</label>
                  <div className="flex flex-wrap gap-2">
                    {DIET_TYPES.map(type => (
                      <button
                        key={type}
                        onClick={() => updateProfile('dietType', type)}
                        className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                          profile.dietType === type 
                            ? 'bg-slate-900 dark:bg-emerald-600 text-white shadow-lg shadow-slate-900/20 dark:shadow-emerald-900/30 transform -translate-y-0.5' 
                            : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4 ml-1">Allergies / Restrictions</label>
                  <div className="flex flex-wrap gap-2">
                    {ALLERGIES.map(allergy => (
                      <button
                        key={allergy}
                        onClick={() => toggleAllergy(allergy)}
                        className={`px-4 py-2 rounded-xl text-sm transition-all border ${
                          profile.allergies.includes(allergy)
                            ? 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 font-medium'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                        }`}
                      >
                        {allergy}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-4 ml-1">Preferred Cuisine</label>
                    <div className="relative">
                      <Utensils className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                      <select
                        value={profile.cuisinePreference}
                        onChange={(e) => updateProfile('cuisinePreference', e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl focus:border-emerald-500 dark:focus:border-emerald-500 focus:bg-white dark:focus:bg-slate-900 outline-none appearance-none cursor-pointer text-slate-900 dark:text-white font-medium transition-colors"
                      >
                        {CUISINES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <div className="absolute right-4 top-4 pointer-events-none text-slate-500">
                          <ChevronRight className="rotate-90 w-4 h-4" />
                      </div>
                    </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="mt-12 flex justify-between items-center pt-6 border-t border-slate-100 dark:border-slate-800">
            {step > 1 ? (
              <button
                onClick={prevStep}
                className="px-6 py-3 text-slate-500 dark:text-slate-400 font-medium hover:text-slate-900 dark:hover:text-white transition flex items-center"
              >
                <ChevronLeft size={20} className="mr-1" /> Back
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                onClick={nextStep}
                className="group px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 transition shadow-lg shadow-slate-900/20 flex items-center font-semibold"
              >
                Next Step <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                onClick={() => onSubmit(profile)}
                disabled={isLoading}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl shadow-xl shadow-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/40 hover:-translate-y-1 transition-all flex items-center justify-center font-bold text-lg disabled:opacity-70 disabled:transform-none disabled:shadow-none"
              >
                {isLoading ? (
                  <>
                     <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></span>
                     Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles size={20} className="mr-2" /> Generate My Plan
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};