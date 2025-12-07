
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserProfile, WeeklyPlan } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING, description: "A brief motivational summary of the weekly plan." },
    averageCalories: { type: Type.NUMBER, description: "Average daily calories." },
    shoppingList: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A consolidated shopping list for the week."
    },
    days: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.NUMBER },
          dayName: { type: Type.STRING },
          totalCalories: { type: Type.NUMBER },
          meals: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                type: { type: Type.STRING, enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'] },
                name: { type: Type.STRING },
                description: { type: Type.STRING, description: "A short, appetizing description of the meal." },
                calories: { type: Type.NUMBER },
                prepTime: { type: Type.STRING },
                macros: {
                  type: Type.OBJECT,
                  properties: {
                    protein: { type: Type.NUMBER },
                    carbs: { type: Type.NUMBER },
                    fats: { type: Type.NUMBER }
                  }
                },
                ingredients: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                recipeInstructions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    }
  }
};

const MOCK_WEEKLY_PLAN: WeeklyPlan = {
  summary: "A high-protein, energy-boosting plan designed to support muscle maintenance and keep you active throughout the week. Features a mix of Mediterranean and classic favorites.",
  averageCalories: 2150,
  shoppingList: [
    "Rolled Oats", "Almond Milk", "Eggs", "Spinach", "Chicken Breast", "Quinoa", "Salmon Fillet", "Sweet Potato", "Greek Yogurt", 
    "Berries", "Avocado", "Whole Wheat Bread", "Olive Oil", "Mixed Nuts", "Broccoli", "Asparagus", "Banana", "Protein Powder"
  ],
  days: Array.from({ length: 7 }, (_, i) => ({
    day: i + 1,
    dayName: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i],
    totalCalories: 2100 + Math.floor(Math.random() * 200),
    meals: [
      {
        id: `d${i+1}-m1`,
        type: 'Breakfast',
        name: "Power Protein Oatmeal",
        description: "A hearty start to your day packed with fiber and protein to keep you full and focused.",
        calories: 450,
        prepTime: "10 min",
        macros: { protein: 25, carbs: 55, fats: 12 },
        ingredients: ["1 cup Oats", "1 scoop Protein Powder", "1/2 cup Berries", "1 tbsp Almond Butter"],
        recipeInstructions: ["Cook oats with water or milk.", "Stir in protein powder after cooking.", "Top with berries and almond butter."]
      },
      {
        id: `d${i+1}-m2`,
        type: 'Lunch',
        name: "Grilled Chicken Quinoa Bowl",
        description: "A balanced lunch featuring lean grilled chicken atop a bed of nutrient-rich quinoa and greens.",
        calories: 650,
        prepTime: "20 min",
        macros: { protein: 45, carbs: 60, fats: 20 },
        ingredients: ["150g Chicken Breast", "1 cup Cooked Quinoa", "1 cup Spinach", "1/2 Avocado", "Lemon Dressing"],
        recipeInstructions: ["Grill chicken until cooked through.", "Assemble bowl with quinoa and veggies.", "Drizzle with dressing."]
      },
      {
        id: `d${i+1}-m3`,
        type: 'Snack',
        name: "Greek Yogurt Parfait",
        description: "A quick and refreshing snack rich in probiotics, layered with crunchy granola.",
        calories: 250,
        prepTime: "5 min",
        macros: { protein: 15, carbs: 30, fats: 5 },
        ingredients: ["1 cup Greek Yogurt", "1 tbsp Honey", "1/4 cup Granola"],
        recipeInstructions: ["Layer yogurt and granola.", "Drizzle honey on top."]
      },
      {
        id: `d${i+1}-m4`,
        type: 'Dinner',
        name: "Baked Salmon with Asparagus",
        description: "Rich in heart-healthy omega-3s, this dinner pairs tender salmon with roasted asparagus.",
        calories: 700,
        prepTime: "25 min",
        macros: { protein: 40, carbs: 35, fats: 35 },
        ingredients: ["200g Salmon Fillet", "1 bunch Asparagus", "1 Sweet Potato", "Olive Oil", "Garlic"],
        recipeInstructions: ["Preheat oven to 400°F (200°C).", "Season salmon and veggies with oil and garlic.", "Bake for 20 minutes."]
      }
    ]
  }))
};

export const generateDietPlan = async (profile: UserProfile): Promise<WeeklyPlan> => {
  const prompt = `
    Generate a 7-day personalized diet plan for a user with the following profile:
    - Age: ${profile.age}
    - Gender: ${profile.gender}
    - Height: ${profile.height}cm
    - Weight: ${profile.weight}kg
    - Activity Level: ${profile.activityLevel}
    - Goal: ${profile.goal}
    - Dietary Preference: ${profile.dietType}
    - Allergies: ${profile.allergies.join(', ')}
    - Cuisine Preference: ${profile.cuisinePreference}

    The plan should be healthy, balanced, and strictly adhere to the dietary restrictions.
    Include recipes, detailed macros (protein, carbs, fats in grams), and a consolidated shopping list.
    Ensure variety across the week.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.7,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as WeeklyPlan;
  } catch (error) {
    console.warn("Gemini API Error (Falling back to mock data for demo):", error);
    // Fallback to mock data if API fails (e.g., no key, quota limit)
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate thinking delay
    return MOCK_WEEKLY_PLAN;
  }
};
