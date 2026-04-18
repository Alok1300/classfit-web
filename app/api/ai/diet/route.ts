import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    const { profile, tdee } = await req.json();
    const openai = new OpenAI({ 
      baseURL: "https://api.groq.com/openai/v1",
      apiKey: process.env.GROQ_API_KEY,
    });

    const prompt = `You are a certified nutritionist. Create a daily meal plan using JSON formatting for:
- Goal: ${profile.goal}
- Diet preference: ${profile.diet}
- Daily calorie target: ${tdee || 2000} kcal
- Weight: ${profile.weight}kg

Return ONLY valid JSON in this exact structure without markdown:
{
  "breakfast": {
    "name": "Oatmeal with berries",
    "description": "Steel-cut oats with mixed berries and honey",
    "calories": 380,
    "protein": 12,
    "carbs": 65,
    "fat": 8,
    "ingredients": ["oats", "mixed berries", "honey", "almond milk"]
  },
  "lunch": {
    "name": "Example",
    "description": "...",
    "calories": 500,
    "protein": 30,
    "carbs": 40,
    "fat": 15,
    "ingredients": []
  },
  "dinner": {
    "name": "Example",
    "description": "...",
    "calories": 500,
    "protein": 30,
    "carbs": 40,
    "fat": 15,
    "ingredients": []
  },
  "snack": {
    "name": "Example",
    "description": "...",
    "calories": 200,
    "protein": 10,
    "carbs": 15,
    "fat": 5,
    "ingredients": []
  },
  "totalCalories": 1580,
  "totalProtein": 82,
  "totalCarbs": 160,
  "totalFat": 43
}`;

    const response = await openai.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' }
    });

    const content = response.choices[0].message.content ?? '{}';
    const cleanContent = content.replace(/```json/g, '').replace(/```/g, '').trim();
    const plan = JSON.parse(cleanContent);
    return NextResponse.json({ ...plan, generatedAt: new Date().toISOString() });
  } catch (err) {
    console.error('Diet AI error:', err);
    return NextResponse.json({ error: 'Failed to generate meal plan' }, { status: 500 });
  }
}
