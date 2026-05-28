import { QuoteForm } from '@/components/QuoteForm'
import { Sparkles } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50/40 to-stone-50 flex flex-col">

      <header className="py-5 px-6 border-b border-amber-100/70 bg-white/80 backdrop-blur-sm">
        <div className="max-w-lg mx-auto flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center shrink-0">
            <Sparkles className="size-4 text-white" />
          </div>
          <span className="font-bold text-stone-800 text-lg tracking-tight">DevisPro</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-14">
        <div className="w-full max-w-lg space-y-8">

          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full tracking-wider uppercase">
              Générateur de devis intelligent
            </div>
            <h1 className="text-4xl font-bold text-stone-900 leading-tight tracking-tight">
              Votre devis professionnel
              <br />
              <span className="text-amber-500">en quelques secondes</span>
            </h1>
            <p className="text-stone-500 leading-relaxed max-w-sm mx-auto">
              Décrivez votre projet et laissez l&apos;IA générer un devis clair,
              professionnel et prêt à envoyer.
            </p>
          </div>

          <QuoteForm />

          <div className="flex items-center justify-center gap-6 text-xs text-stone-400">
            <span>Rapide</span>
            <span className="w-1 h-1 rounded-full bg-stone-300 inline-block" />
            <span>Professionnel</span>
            <span className="w-1 h-1 rounded-full bg-stone-300 inline-block" />
            <span>Personnalisé</span>
          </div>
        </div>
      </main>

      <footer className="py-5 text-center text-xs text-stone-400 border-t border-stone-100">
        Propulsé par n8n &amp; IA
      </footer>
    </div>
  )
}
