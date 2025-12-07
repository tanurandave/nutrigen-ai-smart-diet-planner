import React, { useState, useRef } from 'react';
import { WeeklyPlan } from '../types';
import { MealCard } from './MealCard';
import { NutritionChart } from './NutritionChart';
import { Download, ShoppingCart, Calendar, ArrowLeft, Loader2, Flame } from 'lucide-react';
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

interface PlanDashboardProps {
  plan: WeeklyPlan;
  onReset: () => void;
}

export const PlanDashboard: React.FC<PlanDashboardProps> = ({ plan, onReset }) => {
  const [selectedDay, setSelectedDay] = useState(1);
  const [activeTab, setActiveTab] = useState<'meals' | 'shopping'>('meals');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  
  // Ref for the hidden PDF container
  const pdfContainerRef = useRef<HTMLDivElement>(null);

  const currentDayPlan = plan.days.find(d => d.day === selectedDay);

  const handleDownloadPDF = async () => {
    if (!pdfContainerRef.current) return;
    setIsGeneratingPdf(true);

    try {
      // Initialize PDF (A4 Portrait)
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      // Get all "page" elements from the hidden container
      const pages = pdfContainerRef.current.querySelectorAll('.pdf-page');
      
      for (let i = 0; i < pages.length; i++) {
        const page = pages[i] as HTMLElement;
        
        // Capture the page
        const canvas = await html2canvas(page, {
          scale: 2, // Higher scale for better quality
          useCORS: true,
          backgroundColor: '#ffffff',
          logging: false
        });
        
        const imgData = canvas.toDataURL('image/png');
        const imgProps = pdf.getImageProperties(imgData);
        const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;
        
        // Add page to PDF (skip adding page for the first one as it exists by default)
        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, imgHeight);
      }

      pdf.save(`NutriGen_Plan_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error("PDF Generation failed:", error);
      alert("Could not generate PDF. Please try again or use the print option.");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-20">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 no-print">
        <button 
          onClick={onReset}
          className="group flex items-center text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <div className="p-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg mr-3 shadow-sm group-hover:border-slate-300 dark:group-hover:border-slate-600 transition-colors">
            <ArrowLeft size={16} />
          </div>
          Create New Plan
        </button>
        
        <div className="flex items-center space-x-3 bg-white dark:bg-slate-800 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
          <button 
            onClick={() => setActiveTab('meals')}
             className={`px-4 py-2 rounded-lg flex items-center text-sm font-medium transition-all ${
              activeTab === 'meals' 
                ? 'bg-slate-900 dark:bg-emerald-600 text-white shadow-md' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <Calendar size={16} className="mr-2" /> Meal Plan
          </button>
           <button 
            onClick={() => setActiveTab('shopping')}
            className={`px-4 py-2 rounded-lg flex items-center text-sm font-medium transition-all ${
              activeTab === 'shopping' 
                ? 'bg-slate-900 dark:bg-emerald-600 text-white shadow-md' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <ShoppingCart size={16} className="mr-2" /> Shopping List
          </button>
        </div>
      </div>

      {/* Plan Summary Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-900 rounded-3xl p-8 text-white shadow-2xl print-only transition-colors">
         <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
         <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
         
         <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start justify-between">
            <div className="max-w-2xl">
                <div className="flex items-center space-x-2 text-emerald-400 font-medium text-sm mb-3">
                    <Flame size={16} />
                    <span>Weekly Goal: {plan.averageCalories} kcal/day avg</span>
                </div>
                <h2 className="text-3xl font-bold mb-4 leading-tight">Your Custom Nutrition Plan</h2>
                <p className="text-slate-300 leading-relaxed text-lg font-light">{plan.summary}</p>
            </div>
            
            <button 
                onClick={handleDownloadPDF}
                disabled={isGeneratingPdf}
                className="flex items-center px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl text-white font-medium transition-all border border-white/10 shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isGeneratingPdf ? (
                  <Loader2 size={18} className="mr-2 animate-spin" />
                ) : (
                  <Download size={18} className="mr-2" />
                )}
                {isGeneratingPdf ? "Generating..." : "Export PDF"}
            </button>
         </div>
      </div>

      {/* Main Content */}
      {activeTab === 'meals' ? (
        <div className="space-y-8">
           {/* Day Selector Pills */}
          <div className="flex overflow-x-auto pb-4 space-x-3 no-print scrollbar-hide">
            {plan.days.map((day) => (
              <button
                key={day.day}
                onClick={() => setSelectedDay(day.day)}
                className={`flex-shrink-0 px-6 py-3 rounded-2xl font-medium text-sm transition-all whitespace-nowrap border ${
                  selectedDay === day.day
                    ? 'bg-emerald-500 dark:bg-emerald-600 border-emerald-500 dark:border-emerald-600 text-white shadow-lg shadow-emerald-500/25 transform -translate-y-0.5'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-200 dark:hover:border-emerald-700 hover:text-emerald-700 dark:hover:text-emerald-400'
                }`}
              >
                Day {day.day}
              </button>
            ))}
          </div>

          <div className="grid xl:grid-cols-3 gap-8">
            {/* Meals Column */}
            <div className="xl:col-span-2 space-y-6">
              <div className="flex items-end justify-between mb-4 px-1">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white transition-colors">
                  {currentDayPlan?.dayName || `Day ${selectedDay}`}
                </h3>
                <div className="text-sm font-medium text-slate-500 dark:text-slate-400 flex items-center bg-white dark:bg-slate-800 px-3 py-1 rounded-lg border border-slate-100 dark:border-slate-700 shadow-sm transition-colors">
                   Total: <span className="text-slate-900 dark:text-white ml-1 font-bold">{currentDayPlan?.totalCalories} kcal</span>
                </div>
              </div>
              
              <div className="space-y-5">
                {currentDayPlan?.meals.map((meal) => (
                  <MealCard key={`${selectedDay}-${meal.type}`} meal={meal} />
                ))}
              </div>
            </div>

            {/* Stats Column */}
            <div className="xl:col-span-1">
              <div className="sticky top-24 space-y-6">
                <NutritionChart plan={plan} selectedDay={selectedDay} />
                
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 dark:from-indigo-900 dark:to-purple-900 rounded-3xl p-6 text-white shadow-lg hidden xl:block transition-colors">
                    <h4 className="font-bold text-lg mb-2">Pro Tip</h4>
                    <p className="text-white/80 text-sm leading-relaxed">
                        Consistency is key. If you miss a meal, don't stress. Just get back on track with the next one. Hydration is also crucial for your {plan.averageCalories > 2500 ? 'performance' : 'metabolism'}.
                    </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden max-w-4xl mx-auto transition-colors">
          <div className="p-8 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
             <div className="flex items-center space-x-4">
                <div className="h-12 w-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <ShoppingCart size={24} />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Weekly Shopping List</h2>
                    <p className="text-slate-500 dark:text-slate-400">Consolidated ingredients for your 7-day plan</p>
                </div>
             </div>
          </div>
          
          <div className="p-8">
            <div className="columns-1 md:columns-2 gap-8 space-y-4">
                {plan.shoppingList.map((item, idx) => (
                <div key={idx} className="flex items-start p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-800 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-colors break-inside-avoid group">
                    <div className="mt-1 w-5 h-5 rounded border-2 border-slate-300 dark:border-slate-600 mr-4 flex-shrink-0 group-hover:border-blue-400"></div>
                    <span className="text-slate-700 dark:text-slate-300 font-medium group-hover:text-slate-900 dark:group-hover:text-white">{item}</span>
                </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* HIDDEN PDF TEMPLATE - Used only for generating the PDF */}
      <div 
        ref={pdfContainerRef} 
        style={{ 
          position: 'absolute', 
          top: 0, 
          left: '-9999px', 
          width: '210mm', // A4 Width
          // We don't set height, let it flow, but we split into pages manually via divs
        }}
      >
        {/* PDF Page 1: Summary & Shopping List */}
        <div className="pdf-page bg-white p-10 text-slate-900" style={{ width: '210mm', minHeight: '297mm' }}>
            <div className="mb-8 border-b-2 border-emerald-500 pb-4">
                <h1 className="text-3xl font-bold text-slate-900">NutriGen AI Diet Plan</h1>
                <p className="text-slate-500 text-sm">Generated on {new Date().toLocaleDateString()}</p>
            </div>
            
            <div className="mb-8 bg-slate-50 p-6 rounded-xl border border-slate-200">
                <h2 className="text-xl font-bold text-emerald-600 mb-2">Weekly Summary</h2>
                <p className="text-slate-700 leading-relaxed">{plan.summary}</p>
                <div className="mt-4 font-bold text-slate-900">Average Calories: {plan.averageCalories} kcal/day</div>
            </div>

            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200 flex items-center">
                    <ShoppingCart className="w-5 h-5 mr-2 text-emerald-500" /> Shopping List
                </h2>
                <div className="columns-2 gap-8 text-sm">
                    {plan.shoppingList.map((item, idx) => (
                        <div key={idx} className="mb-2 flex items-center break-inside-avoid">
                            <div className="w-3 h-3 border border-slate-300 rounded mr-2"></div>
                            {item}
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* PDF Page 2+: Daily Plans (One Day Per Page) */}
        {plan.days.map((day) => (
             <div key={day.day} className="pdf-page bg-white p-10 text-slate-900" style={{ width: '210mm', minHeight: '297mm' }}>
                <div className="mb-6 flex justify-between items-center border-b-2 border-emerald-500 pb-2">
                    <h2 className="text-2xl font-bold text-slate-900">Day {day.day} - {day.dayName}</h2>
                    <span className="text-lg font-bold text-emerald-600">{day.totalCalories} kcal</span>
                </div>

                <div className="space-y-6">
                    {day.meals.map((meal) => (
                        <div key={meal.type} className="border border-slate-200 rounded-xl p-4 bg-slate-50 break-inside-avoid">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded mb-1 inline-block">{meal.type}</span>
                                    <h3 className="text-lg font-bold text-slate-900">{meal.name}</h3>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-slate-900">{meal.calories} kcal</div>
                                    <div className="text-xs text-slate-500">{meal.prepTime}</div>
                                </div>
                            </div>
                            
                            {/* Macros */}
                            <div className="flex space-x-4 text-sm text-slate-600 mb-3 bg-white p-2 rounded border border-slate-100">
                                <span><strong>P:</strong> {meal.macros.protein}g</span>
                                <span><strong>C:</strong> {meal.macros.carbs}g</span>
                                <span><strong>F:</strong> {meal.macros.fats}g</span>
                            </div>

                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <h4 className="font-bold text-slate-800 mb-1">Ingredients</h4>
                                    <ul className="list-disc list-inside text-slate-600 text-xs">
                                        {meal.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 mb-1">Instructions</h4>
                                    <ol className="list-decimal list-inside text-slate-600 text-xs">
                                        {meal.recipeInstructions.map((inst, i) => <li key={i}>{inst}</li>)}
                                    </ol>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
             </div>
        ))}
      </div>
    </div>
  );
};