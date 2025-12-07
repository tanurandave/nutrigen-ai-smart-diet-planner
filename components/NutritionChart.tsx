import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { DailyPlan, WeeklyPlan } from '../types';

interface NutritionChartProps {
  plan: WeeklyPlan;
  selectedDay?: number;
}

// Updated premium color palette
const COLORS = ['#10B981', '#3B82F6', '#F59E0B']; // Emerald, Blue, Amber

export const NutritionChart: React.FC<NutritionChartProps> = ({ plan, selectedDay }) => {
  const currentDay = selectedDay ? plan.days.find(d => d.day === selectedDay) : null;
  
  // Calculate averages if no specific day selected, or use specific day
  let protein = 0, carbs = 0, fats = 0;
  
  if (currentDay) {
    currentDay.meals.forEach(m => {
      protein += m.macros.protein;
      carbs += m.macros.carbs;
      fats += m.macros.fats;
    });
  } else {
    // Average across the week
    plan.days.forEach(d => {
      d.meals.forEach(m => {
        protein += m.macros.protein;
        carbs += m.macros.carbs;
        fats += m.macros.fats;
      });
    });
    protein = Math.round(protein / 7);
    carbs = Math.round(carbs / 7);
    fats = Math.round(fats / 7);
  }

  const macroData = [
    { name: 'Protein (g)', value: protein },
    { name: 'Carbs (g)', value: carbs },
    { name: 'Fats (g)', value: fats },
  ];

  const calorieData = plan.days.map(d => ({
    name: `Day ${d.day}`,
    calories: d.totalCalories
  }));

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center transition-colors">
        <h3 className="text-base font-bold text-slate-800 dark:text-white mb-2 w-full text-left">
          {selectedDay ? `Day ${selectedDay} Macro Split` : 'Average Weekly Split'}
        </h3>
        <div className="w-full h-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={macroData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={75}
                paddingAngle={6}
                dataKey="value"
                stroke="none"
              >
                {macroData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', color: '#1e293b' }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36} 
                iconType="circle"
                formatter={(value) => <span className="text-slate-600 dark:text-slate-400 text-xs font-medium ml-1">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center transition-colors">
        <h3 className="text-base font-bold text-slate-800 dark:text-white mb-4 w-full text-left">Weekly Calorie Trend</h3>
        <div className="w-full h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={calorieData} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                tick={{fontSize: 10, fill: '#94a3b8'}} 
                stroke="none" 
                tickLine={false}
                dy={10}
              />
              <YAxis 
                stroke="none" 
                tick={{fontSize: 10, fill: '#94a3b8'}}
                tickLine={false}
              />
              <Tooltip 
                cursor={{fill: '#f8fafc'}}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', color: '#1e293b' }}
              />
              <Bar dataKey="calories" fill="#3B82F6" radius={[4, 4, 4, 4]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};