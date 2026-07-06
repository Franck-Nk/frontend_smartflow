import React from 'react'
import { Link } from 'react-router-dom'
import { Home, Sparkles } from 'lucide-react'
import Button from '../components/common/Button'
import { useGsapFadeIn } from '../hooks/useGsap'

export default function NotFound() {
  const ref = useGsapFadeIn<HTMLDivElement>()

  return (
    <div className="min-h-screen flex items-center justify-center mesh-bg px-4">
      <div ref={ref} className="text-center max-w-md">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-800 rounded-sf-2xl shadow-glow mb-8">
          <Sparkles className="h-8 w-8 text-white" strokeWidth={1.75} />
        </div>
        <p className="font-accent text-8xl font-bold text-primary-600/20 mb-2">404</p>
        <h1 className="text-h1 font-heading text-ink mb-3">Page introuvable</h1>
        <p className="text-body text-ink-500 mb-10">La page que vous recherchez n'existe pas ou a été déplacée.</p>
        <Link to="/catalog">
          <Button size="lg">
            <Home className="h-5 w-5" strokeWidth={1.75} />
            Retour à l'accueil
          </Button>
        </Link>
      </div>
    </div>
  )
}
