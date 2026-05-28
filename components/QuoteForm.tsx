'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent } from '@/components/ui/card'
import { Loader2, FileText, Clock, Users } from 'lucide-react'
import { generateQuote } from '@/lib/webhook'
import { QuoteResult } from '@/components/QuoteResult'
import type { QuoteResponse } from '@/types/quote'

type FormState = {
  projectDescription: string
  estimatedHours: string
  clientType: string
}

export function QuoteForm() {
  const [form, setForm] = useState<FormState>({
    projectDescription: '',
    estimatedHours: '',
    clientType: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [quote, setQuote] = useState<QuoteResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const isValid =
    form.projectDescription.trim() !== '' &&
    form.estimatedHours !== '' &&
    form.clientType !== ''

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValid) return
    setIsLoading(true)
    setError(null)
    setQuote(null)
    try {
      const result = await generateQuote({
        projectDescription: form.projectDescription,
        estimatedHours: parseInt(form.estimatedHours),
        clientType: form.clientType as 'Startup' | 'Enterprise' | 'Freelance' | 'Non-profit',
      })
      setQuote(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full border border-amber-100 bg-white shadow-xl ring-0">
      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">

          <div className="space-y-2">
            <Label
              htmlFor="description"
              className="flex items-center gap-2 text-sm font-semibold text-stone-700"
            >
              <FileText className="size-4 text-amber-500" />
              Description du projet
            </Label>
            <p className="text-xs text-stone-400">
              Décrivez les livrables, les objectifs et le contexte de votre projet.
            </p>
            <Textarea
              id="description"
              placeholder="Ex : Création d'un site vitrine pour une boutique artisanale, incluant une page d'accueil, une galerie produits et un formulaire de contact…"
              value={form.projectDescription}
              onChange={(e) =>
                setForm({ ...form, projectDescription: e.target.value })
              }
              required
              className="min-h-[110px] resize-none border-stone-200 focus-visible:border-amber-400 focus-visible:ring-amber-200"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="hours"
              className="flex items-center gap-2 text-sm font-semibold text-stone-700"
            >
              <Clock className="size-4 text-amber-500" />
              Heures estimées
            </Label>
            <p className="text-xs text-stone-400">
              Votre estimation du temps de travail nécessaire pour ce projet.
            </p>
            <Input
              id="hours"
              type="number"
              min={1}
              placeholder="Ex : 40"
              value={form.estimatedHours}
              onChange={(e) =>
                setForm({ ...form, estimatedHours: e.target.value })
              }
              required
              className="h-10 border-stone-200 focus-visible:border-amber-400 focus-visible:ring-amber-200"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="clientType"
              className="flex items-center gap-2 text-sm font-semibold text-stone-700"
            >
              <Users className="size-4 text-amber-500" />
              Type de client
            </Label>
            <p className="text-xs text-stone-400">
              Le profil du client influence le ton et le niveau de détail du devis.
            </p>
            <Select
              value={form.clientType}
              onValueChange={(value) =>
                setForm({ ...form, clientType: value ?? '' })
              }
            >
              <SelectTrigger
                id="clientType"
                className="h-10 w-full border-stone-200 focus-visible:border-amber-400"
              >
                <SelectValue placeholder="Sélectionnez le profil client…" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Startup">Startup</SelectItem>
                <SelectItem value="Enterprise">Entreprise</SelectItem>
                <SelectItem value="Freelance">Freelance</SelectItem>
                <SelectItem value="Non-profit">Association / Non-profit</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            disabled={isLoading || !isValid}
            className="w-full h-11 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="size-4 animate-spin mr-2" />
                Génération en cours…
              </>
            ) : (
              'Créer un devis'
            )}
          </Button>

          {error && (
            <p className="text-sm text-red-500 text-center">{error}</p>
          )}
        </form>
      </CardContent>

      {quote && <QuoteResult quote={quote} />}
    </Card>
  )
}
