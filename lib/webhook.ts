import type { QuoteRequest, QuoteResponse } from '@/types/quote'

export async function generateQuote(data: QuoteRequest): Promise<QuoteResponse> {
  const res = await fetch('/api/quote', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    throw new Error(`Erreur ${res.status} lors de la génération du devis`)
  }

  return res.json()
}
