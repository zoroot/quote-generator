'use client'

import { CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import type { QuoteResponse } from '@/types/quote'

export function QuoteResult({ quote }: { quote: QuoteResponse }) {
  const formattedDate = new Date(quote.generatedAt).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const copyText = () => {
    const text = [
      quote.title,
      '',
      ...quote.lineItems.map(
        (item) =>
          `${item.description} — ${item.hours}h × ${item.rate}€ = ${item.total.toLocaleString('fr-FR')}€`
      ),
      '',
      `TOTAL : ${quote.totalPrice.toLocaleString('fr-FR')} ${quote.currency}`,
      '',
      quote.notes,
    ].join('\n')
    navigator.clipboard.writeText(text)
  }

  return (
    <>
      <Separator className="bg-amber-100" />
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-lg font-bold text-stone-900 leading-snug">
            {quote.title}
          </CardTitle>
          <Badge className="shrink-0 bg-amber-100 text-amber-700 hover:bg-amber-100 border-0">
            {quote.currency}
          </Badge>
        </div>
        <p className="text-xs text-stone-400">Généré le {formattedDate}</p>
      </CardHeader>

      <CardContent className="space-y-4 pb-6">
        <div className="rounded-lg border border-stone-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-stone-50 text-stone-500 text-xs uppercase tracking-wide">
                <th className="text-left px-4 py-2.5">Poste</th>
                <th className="text-right px-4 py-2.5">Heures</th>
                <th className="text-right px-4 py-2.5">Taux</th>
                <th className="text-right px-4 py-2.5">Total</th>
              </tr>
            </thead>
            <tbody>
              {quote.lineItems.map((item, i) => (
                <tr key={i} className="border-t border-stone-100">
                  <td className="px-4 py-3 text-stone-700">{item.description}</td>
                  <td className="px-4 py-3 text-right text-stone-500">{item.hours}h</td>
                  <td className="px-4 py-3 text-right text-stone-500">{item.rate}€</td>
                  <td className="px-4 py-3 text-right font-medium text-stone-800">
                    {item.total.toLocaleString('fr-FR')}€
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-amber-200 bg-amber-50">
                <td colSpan={3} className="px-4 py-3 font-bold text-stone-800">
                  Total
                </td>
                <td className="px-4 py-3 text-right font-bold text-amber-600 text-base">
                  {quote.totalPrice.toLocaleString('fr-FR')} {quote.currency}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {quote.notes && (
          <p className="text-xs text-stone-400 leading-relaxed">{quote.notes}</p>
        )}

        <button
          onClick={copyText}
          className="w-full h-9 rounded-lg border border-stone-200 text-sm text-stone-500 hover:bg-stone-50 hover:text-stone-700 transition-colors"
        >
          Copier le devis
        </button>
      </CardContent>
    </>
  )
}
