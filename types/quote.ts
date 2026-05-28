export type ClientType = 'Startup' | 'Enterprise' | 'Freelance' | 'Non-profit'

export type QuoteRequest = {
  projectDescription: string
  estimatedHours: number
  clientType: ClientType
}

export type LineItem = {
  description: string
  hours: number
  rate: number
  total: number
}

export type QuoteResponse = {
  title: string
  lineItems: LineItem[]
  totalPrice: number
  currency: string
  notes: string
  generatedAt: string
}
