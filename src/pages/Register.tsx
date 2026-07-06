import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '../contexts/AuthContext'
import toast from 'react-hot-toast'
import { User, Mail, Lock, Eye, EyeOff, Sparkles } from 'lucide-react'
import Button from '../components/common/Button'
import Input, { Select } from '../components/common/Input'
import { useGsapFadeIn } from '../hooks/useGsap'

const registerSchema = z.object({
  firstName: z.string().min(2, 'Prénom requis'),
  lastName: z.string().min(2, 'Nom requis'),
  email: z.string().email('Email invalide'),
  phoneNumber: z.string().optional(),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
  confirmPassword: z.string().min(1, 'Confirmation requise'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
})

type RegisterFormData = z.infer<typeof registerSchema>

export default function Register() {
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = React.useState(false)
  const [selectedRole, setSelectedRole] = React.useState<'ORGANIZER' | 'PARTICIPANT'>('PARTICIPANT')
  const cardRef = useGsapFadeIn<HTMLDivElement>()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await registerUser({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phoneNumber: data.phoneNumber,
        password: data.password,
        role: selectedRole,
      })
      toast.success('Inscription réussie !')
      navigate('/login')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors de l\'inscription')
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
          <h1 className="text-h1 font-heading text-ink">Inscription</h1>
          <p className="text-body text-ink-500 mt-3">Créez votre compte SmartFlow</p>
        </div>

        <div ref={cardRef} className="glass-card shadow-soft-lg p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Select
              label="Rôle"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as typeof selectedRole)}
              options={[
                { value: 'PARTICIPANT', label: 'Participant' },
                { value: 'ORGANIZER', label: 'Organisateur' },
              ]}
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Prénom"
                placeholder="Jean"
                icon={<User className="h-4 w-4" strokeWidth={1.75} />}
                error={errors.firstName?.message}
                {...register('firstName')}
              />
              <Input
                label="Nom"
                placeholder="Dupont"
                icon={<User className="h-4 w-4" strokeWidth={1.75} />}
                error={errors.lastName?.message}
                {...register('lastName')}
              />
            </div>

            <Input
              label="Email"
              type="email"
              placeholder="vous@exemple.com"
              icon={<Mail className="h-4 w-4" strokeWidth={1.75} />}
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              label="Numéro de téléphone (optionnel)"
              type="tel"
              placeholder="+33 6 12 34 56 78"
              icon={<Mail className="h-4 w-4" strokeWidth={1.75} />}
              {...register('phoneNumber')}
            />

            <div>
              <label className="block text-label text-ink-600 mb-2">Mot de passe</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400 pointer-events-none" strokeWidth={1.75} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password')}
                  className="input-premium pl-11 pr-11"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-2 text-caption text-danger-600">{errors.password.message}</p>}
            </div>

            <Input
              label="Confirmer le mot de passe"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              icon={<Lock className="h-4 w-4" strokeWidth={1.75} />}
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />

            <Button type="submit" loading={isSubmitting} className="w-full" size="lg">
              S'inscrire
            </Button>
          </form>

          <p className="mt-8 text-center text-body text-ink-500">
            Déjà un compte ?{' '}
            <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium transition-colors">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
