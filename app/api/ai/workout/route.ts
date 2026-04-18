import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    const { profile } = await req.json();
    const openai = new OpenAI({ 
      baseURL: "https://api.groq.com/openai/v1",
      apiKey: process.env.GROQ_API_KEY,
    });

    const prompt = `You are a certified personal trainer. Create a 7-day workout plan for:
- Goal: ${profile.goal}
- Activity Level: ${profile.activityLevel}
- Age: ${profile.age}, Gender: ${profile.gender}
- Weight: ${profile.weight}kg

Return ONLY valid JSON in this exact structure without any markdown formatting or backticks:
{
  "days": [
    {
      "day": "Monday",
      "focus": "Push (Chest, Shoulders, Triceps)",
      "duration": 45,
      "exercises": [
        {
          "name": "Bench Press",
          "sets": 4,
          "reps": "8-10",
          "rest": "90s",
          "muscleGroup": "Chest",
          "notes": "Keep back flat"
        }
      ]
    }
  ]
}
Include all 7 days with rest days formatted identically but with empty exercises array.`;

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
    console.error('Workout AI error:', err);
    return NextResponse.json({ error: 'Failed to generate workout plan' }, { status: 500 });
  }
}
