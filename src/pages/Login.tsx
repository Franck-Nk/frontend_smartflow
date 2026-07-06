import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '../contexts/AuthContext'
import toast from 'react-hot-toast'
import { Mail, Lock, Eye, EyeOff, Sparkles } from 'lucide-react'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import { useGsapFadeIn } from '../hooks/useGsap'

const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
})

type LoginFormData = z.infer<typeof loginSchema>

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = React.useState(false)
  const cardRef = useGsapFadeIn<HTMLDivElement>()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      const user = await login(data.email, data.password)
      toast.success('Connexion réussie !')
      const destination =
        user.role === 'ADMIN'
          ? '/admin/dashboard'
          : user.role === 'ORGANIZER'
            ? '/organizer/dashboard'
            : '/catalog'
      navigate(destination)
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur de connexion')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-auth px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-3 mb-6 group">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-800 rounded-sf-xl flex items-center justify-center shadow-glow transition-transform duration-250 group-hover:scale-105">
              <Sparkles className="h-6 w-6 text-white" strokeWidth={2} />
            </div>
          </Link>
          <h1 className="text-h1 font-heading text-ink">Connexion</h1>
          <p className="text-body text-ink-500 mt-3">Connectez-vous à votre compte SmartFlow</p>
        </div>

        <div ref={cardRef} className="glass-card shadow-soft-lg p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Input
              label="Email"
              type="email"
              placeholder="vous@exemple.com"
              icon={<Mail className="h-5 w-5" strokeWidth={1.75} />}
              error={errors.email?.message}
              {...register('email')}
            />

            <div>
              <label className="block text-label text-ink-600 mb-2">Mot de passe</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-ink-400 pointer-events-none" strokeWidth={1.75} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password')}
                  className="input-premium pl-11 pr-11"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && <p className="mt-2 text-caption text-danger-600">{errors.password.message}</p>}
            </div>

            <Button type="submit" loading={isSubmitting} className="w-full" size="lg">
              Se connecter
            </Button>
          </form>

          <p className="mt-8 text-center text-body text-ink-500">
            Pas encore de compte ?{' '}
            <Link to="/register" className="text-primary-600 hover:text-primary-700 font-medium transition-colors">
              S'inscrire
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
