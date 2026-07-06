import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '../contexts/AuthContext'
import PageHeader from '../components/common/PageHeader'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import Avatar from '../components/common/Avatar'
import Badge from '../components/common/Badge'
import { getRoleLabel } from '../utils/helpers'
import { User, Mail, Lock } from 'lucide-react'
import { useGsapFadeIn } from '../hooks/useGsap'

const settingsSchema = z.object({
  firstName: z.string().min(2, 'Prénom requis'),
  lastName: z.string().min(2, 'Nom requis'),
  phoneNumber: z.string().optional(),
  password: z.string().optional(),
  confirmPassword: z.string().optional(),
}).refine((data) => {
  if (data.password && data.password.length < 6) return false
  return true
}, {
  message: 'Le mot de passe doit contenir au moins 6 caractères',
  path: ['password'],
}).refine((data) => {
  if (data.password && data.password !== data.confirmPassword) return false
  return true
}, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
})

type SettingsFormData = z.infer<typeof settingsSchema>

export default function Settings() {
  const { user, updateUser } = useAuth()
  const cardRef = useGsapFadeIn<HTMLDivElement>()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      phoneNumber: user?.phoneNumber ?? '',
    },
  })

  const onSubmit = async (data: SettingsFormData) => {
    const payload: { firstName: string; lastName: string; phoneNumber?: string; password?: string } = {
      firstName: data.firstName,
      lastName: data.lastName,
      phoneNumber: data.phoneNumber || undefined,
    }
    if (data.password) {
      payload.password = data.password
    }
    await updateUser(payload)
  }

  if (!user) return null

  return (
    <div className="page-container">
      <PageHeader
        title="Paramètres"
        subtitle="Gérez vos informations personnelles et votre compte"
      />

      <div ref={cardRef} className="max-w-2xl">
        <Card hover={false}>
          <div className="p-8">
            <div className="flex items-center gap-5 pb-8 mb-8 border-b border-ink-100">
              <Avatar name={`${user.firstName} ${user.lastName}`} size="lg" />
              <div>
                <p className="text-h3 font-heading text-ink">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-body text-ink-500 mt-1">{user.email}</p>
                <Badge variant="primary" className="mt-2">
                  {getRoleLabel(user.role)}
                </Badge>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input
                  label="Prénom"
                  icon={<User className="h-4 w-4" strokeWidth={1.75} />}
                  error={errors.firstName?.message}
                  {...register('firstName')}
                />
                <Input
                  label="Nom"
                  icon={<User className="h-4 w-4" strokeWidth={1.75} />}
                  error={errors.lastName?.message}
                  {...register('lastName')}
                />
              </div>

              <Input
                label="Email"
                type="email"
                value={user.email}
                disabled
                icon={<Mail className="h-4 w-4" strokeWidth={1.75} />}
                helperText="L'email ne peut pas être modifié"
              />

              <Input
                label="Numéro de téléphone"
                type="tel"
                placeholder="+33 6 12 34 56 78"
                error={errors.phoneNumber?.message}
                {...register('phoneNumber')}
              />

              <div className="pt-6 border-t border-ink-100">
                <h3 className="text-h3 font-heading text-ink mb-1">Changer le mot de passe</h3>
                <p className="text-caption text-ink-500 mb-5">Laissez vide pour conserver le mot de passe actuel</p>

                <div className="space-y-5">
                  <Input
                    label="Nouveau mot de passe"
                    type="password"
                    placeholder="••••••••"
                    icon={<Lock className="h-4 w-4" strokeWidth={1.75} />}
                    error={errors.password?.message}
                    {...register('password')}
                  />
                  <Input
                    label="Confirmer le mot de passe"
                    type="password"
                    placeholder="••••••••"
                    icon={<Lock className="h-4 w-4" strokeWidth={1.75} />}
                    error={errors.confirmPassword?.message}
                    {...register('confirmPassword')}
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button type="submit" loading={isSubmitting}>
                  Enregistrer les modifications
                </Button>
              </div>
            </form>
          </div>
        </Card>
      </div>
    </div>
  )
}
