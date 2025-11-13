import { NextRequest, NextResponse } from 'next/server'
import { TripPreferences, createItineraryPrompt } from '@/lib/gemini-server'
import { generateWithGemini } from '@/lib/gemini-direct'

export const runtime = 'edge'
export const maxDuration = 30

export async function POST(request: NextRequest) {
  try {
    const preferences: TripPreferences = await request.json()

    // Validate preferences
    if (!preferences.destination || !preferences.duration || !preferences.budget) {
      return NextResponse.json(
        { error: 'Missing required preferences' },
        { status: 400 }
      )
    }

    const geminiKey = process.env.GEMINI_API_KEY
    if (!geminiKey) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY not configured on server.' },
        { status: 500 }
      )
    }

    const prompt = createItineraryPrompt(preferences)
    console.log('🚀 Generating itinerary with Google Gemini...')

    try {
      const text = await generateWithGemini({ prompt, maxRetries: 4 })
      let cleanedText = text.replace(/```json\n?/gi, '').replace(/```\n?/g, '').trim()
      const jsonMatch = cleanedText.match(/\{[\s\S]*\}/)
      if (jsonMatch) cleanedText = jsonMatch[0]
      const itinerary = JSON.parse(cleanedText)

      const generatedItinerary = {
        ...itinerary,
        id: `itinerary_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date().toISOString(),
        provider: 'gemini'
      }

      console.log('✅ Successfully generated itinerary with Gemini')
      return NextResponse.json(generatedItinerary)
    } catch (e: any) {
      console.error('❌ Gemini generation failed:', e.message)
      const rateLimited = /429|rate limit|quota/i.test(e.message)
      return NextResponse.json(
        { error: rateLimited ? 'Gemini quota/rate limit reached. Please wait a minute or enable billing / rotate to GEMINI_API_KEY_ALT.' : 'Gemini generation failed: ' + e.message },
        { status: rateLimited ? 429 : 500 }
      )
    }
  } catch (error) {
    console.error('❌ Unexpected error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}
