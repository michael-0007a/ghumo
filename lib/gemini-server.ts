// Server-side Gemini prompt helper (Gemini-only version)
export interface TripPreferences {
  tripType: 'leisure' | 'business' | 'adventure' | 'cultural' | 'romantic' | 'family' | 'solo' | 'group'
  destination: string
  duration: number
  budget: 'budget' | 'mid-range' | 'luxury'
  travelers: number
  interests: string[]
  accommodation: 'hotel' | 'hostel' | 'airbnb' | 'resort' | 'camping'
  transportation: 'flight' | 'train' | 'bus' | 'car' | 'cruise'
  specialRequirements?: string
}

export function createItineraryPrompt(preferences: TripPreferences): string {
  return `You are an expert travel planner. Create a JSON itinerary strictly following this schema and trip preferences.\n\nDestination: ${preferences.destination}\nTrip Type: ${preferences.tripType}\nDuration: ${preferences.duration} days\nBudget Level: ${preferences.budget}\nTravelers: ${preferences.travelers}\nInterests: ${preferences.interests.join(', ')}\nAccommodation: ${preferences.accommodation}\nTransportation: ${preferences.transportation}\nSpecial Requirements: ${preferences.specialRequirements || 'None'}\n\nReturn ONLY valid JSON (no markdown fences) with structure: { \n  \"title\": string, \n  \"destination\": string, \n  \"duration\": number, \n  \"totalBudget\": { \"estimated\": number, \"currency\": \"INR\" }, \n  \"summary\": string, \n  \"highlights\": string[], \n  \"days\": [ { \n    \"day\": number, \n    \"date\": \"YYYY-MM-DD\", \n    \"title\": string, \n    \"activities\": [ { \"time\": \"HH:MM\", \"title\": string, \"description\": string, \"duration\": string, \"cost\": number, \"location\": string, \"category\": string } ], \n    \"meals\": [ { \"time\": \"HH:MM\", \"type\": string, \"restaurant\": string, \"cuisine\": string, \"cost\": number, \"location\": string, \"description\": string } ], \n    \"accommodation\": string, \n    \"transportation\": string, \n    \"budget\": { \"estimated\": number, \"currency\": \"INR\" }, \n    \"tips\": string[] \n  } ], \n  \"recommendations\": { \n    \"packing\": string[], \n    \"localTips\": string[], \n    \"emergencyContacts\": string[], \n    \"weatherAdvice\": string \n  } \n}\nEnsure realistic INR costs and culturally relevant details.`
}
