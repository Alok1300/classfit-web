import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    const { goal, name } = await req.json();
    const openai = new OpenAI({ 
      baseURL: "https://api.groq.com/openai/v1",
      apiKey: process.env.GROQ_API_KEY,
    });

    const response = await openai.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: 'You are a motivational fitness coach. Give ONE concise, actionable, and inspiring tip about fitness or nutrition. Max 2 sentences. No fluff. Be specific and practical.',
        },
        {
          role: 'user',
          content: `Give a personalized fitness tip for ${name || 'a user'} who wants to ${goal?.replace(/_/g, ' ')}. Make it specific and actionable.`,
        },
      ],
      max_tokens: 150,
    });

    const tip = response.choices[0].message.content?.trim() ?? 'Stay consistent and trust the process!';
    return NextResponse.json({ tip: tip.replace(/"/g, '') });
  } catch (err) {
    console.error('Tip AI error:', err);
    return NextResponse.json({ tip: 'Stay consistent and trust the process — every rep counts.' });
  }
}
