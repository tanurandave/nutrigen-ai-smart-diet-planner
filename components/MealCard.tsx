
import React, { useState } from 'react';
import { Meal } from '../types';
import { ChevronDown, Clock, Flame, Sunrise, Sun, Moon, Coffee, Utensils, Check } from 'lucide-react';

interface MealCardProps {
  meal: Meal;
}

export const MealCard: React.FC<MealCardProps> = ({ meal }) => {
  const [expanded, setExpanded] = useState(false);
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set());
  const [checkedInstructions, setCheckedInstructions] = useState<Set<number>>(new Set());

  const toggleIngredient = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    const next = new Set(checkedIngredients);
    if (next.has(index)) next.delete(index);
    else next.add(index);
    setCheckedIngredients(next);
  };

  const toggleInstruction = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    const next = new Set(checkedInstructions);
    if (next.has(index)) next.delete(index);
    else next.add(index);
    setCheckedInstructions(next);
  };

  const getTypeStyles = (type: string) => {
    switch(type) {
        case 'Breakfast': return { 
            color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800',
            icon: <Sunrise size={14} className="mr-1.5" />
        };
        case 'Lunch': return { 
            color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800',
            icon: <Sun size={14} className="mr-1.5" />
        };
        case 'Dinner': return { 
            color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800',
            icon: <Moon size={14} className="mr-1.5" />
        };
        default: return { 
            color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
            icon: <Coffee size={14} className="mr-1.5" />
        };
    }
  };

  const typeStyle = getTypeStyles(meal.type);

  return (
    <div className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-300 overflow-hidden ${expanded ? 'shadow-lg border-slate-200 dark:border-slate-700' : 'shadow-sm border-slate-100 dark:border-slate-800 hover:shadow-md'}`}>
      <div 
        className="p-5 cursor-pointer flex justify-between items-start group"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-1 pr-4">
          <div className="flex items-center space-x-3 mb-2">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border flex items-center ${typeStyle.color}`}>
              {typeStyle.icon} {meal.type}
            </span>
            <span className="text-slate-400 dark:text-slate-500 text-xs flex items-center font-medium">
              <Clock className="w-3 h-3 mr-1" /> {meal.prepTime}
            </span>
          </div>
          <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{meal.name}</h4>
          {meal.description && (
            <p className={`text-sm text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed transition-all duration-300 ${expanded ? '' : 'line-clamp-2'}`}>
              {meal.description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-6 flex-shrink-0 mt-1">
            <div className="hidden sm:flex flex-col items-end text-sm">
                 <span className="flex items-center text-slate-900 dark:text-white font-bold">
                    <Flame className="w-4 h-4 mr-1 text-orange-500 fill-orange-500" /> {meal.calories}
                </span>
                <span className="text-slate-400 dark:text-slate-500 text-xs">kcal</span>
            </div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-slate-50 dark:bg-slate-800 transition-transform duration-300 ${expanded ? 'rotate-180 bg-slate-100 dark:bg-slate-700' : ''}`}>
                <ChevronDown size={18} className="text-slate-400 dark:text-slate-500" />
            </div>
        </div>
      </div>

      <div className={`transition-all duration-300 ease-in-out overflow-hidden ${expanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-5 pb-6 pt-0">
          <div className="h-px w-full bg-slate-100 dark:bg-slate-800 mb-5"></div>
          
          {/* Macros Bar */}
          <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-800 rounded-xl p-3 mb-5 text-sm border border-slate-100 dark:border-slate-700">
             <div className="text-center flex-1 border-r border-slate-200 dark:border-slate-700">
                <div className="text-slate-400 dark:text-slate-500 text-xs uppercase font-bold tracking-wider mb-0.5">Protein</div>
                <div className="font-bold text-slate-800 dark:text-slate-200">{meal.macros.protein}g</div>
             </div>
             <div className="text-center flex-1 border-r border-slate-200 dark:border-slate-700">
                <div className="text-slate-400 dark:text-slate-500 text-xs uppercase font-bold tracking-wider mb-0.5">Carbs</div>
                <div className="font-bold text-slate-800 dark:text-slate-200">{meal.macros.carbs}g</div>
             </div>
             <div className="text-center flex-1">
                <div className="text-slate-400 dark:text-slate-500 text-xs uppercase font-bold tracking-wider mb-0.5">Fats</div>
                <div className="font-bold text-slate-800 dark:text-slate-200">{meal.macros.fats}g</div>
             </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h5 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center">
                 <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></div> Ingredients
              </h5>
              <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                {meal.ingredients.map((ing, idx) => {
                  const isChecked = checkedIngredients.has(idx);
                  return (
                    <li key={idx} 
                      className={`flex items-start group cursor-pointer select-none transition-all ${isChecked ? 'text-slate-400 dark:text-slate-600' : ''}`}
                      onClick={(e) => toggleIngredient(e, idx)}
                    >
                       <div className={`mt-0.5 mr-3 flex-shrink-0 w-4 h-4 rounded border transition-colors flex items-center justify-center ${
                           isChecked 
                           ? 'bg-emerald-500 border-emerald-500 text-white' 
                           : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 group-hover:border-emerald-400'
                       }`}>
                           {isChecked && <Check size={10} strokeWidth={4} />}
                       </div>
                       <span className={isChecked ? 'line-through decoration-slate-300 dark:decoration-slate-600' : ''}>{ing}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <h5 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center">
                 <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div> Instructions
              </h5>
              <div className="text-sm text-slate-600 dark:text-slate-400 space-y-3">
                {meal.recipeInstructions.map((step, idx) => {
                  const isChecked = checkedInstructions.has(idx);
                  return (
                    <div key={idx} 
                      className={`flex group cursor-pointer select-none transition-all ${isChecked ? 'text-slate-400 dark:text-slate-600' : ''}`}
                      onClick={(e) => toggleInstruction(e, idx)}
                    >
                       <div className={`mt-0.5 mr-3 flex-shrink-0 w-5 h-5 rounded-full border flex items-center justify-center transition-colors text-[10px] font-bold ${
                           isChecked 
                           ? 'bg-blue-500 border-blue-500 text-white' 
                           : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-400 group-hover:border-blue-400'
                       }`}>
                         {isChecked ? <Check size={12} strokeWidth={3} /> : idx + 1}
                       </div>
                       <span className={isChecked ? 'line-through decoration-slate-300 dark:decoration-slate-600' : ''}>{step}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
