import React from 'react'
import Card from '../common/Card'
import { User } from '../../contexts/types'
import { getRoleLabel } from '../../utils/helpers'
import { Trash2, Edit } from 'lucide-react'
import Avatar from '../common/Avatar'
import Badge from '../common/Badge'

interface UserManagementProps {
  users: User[]
  onDelete: (id: string) => void
  onEdit: (user: User) => void
}

export default function UserManagement({ users, onDelete, onEdit }: UserManagementProps) {
  return (
    <Card hover={false} className="!p-0">
      <div className="overflow-x-auto">
        <table className="table-premium">
          <thead>
            <tr>
              <th>Utilisateur</th>
              <th>Email</th>
              <th>Rôle</th>
              <th>Inscrit le</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className="flex items-center gap-4">
                    <Avatar name={`${user.firstName} ${user.lastName}`} size="md" />
                    <div className="text-label font-medium text-ink">
                      {user.firstName} {user.lastName}
                    </div>
                  </div>
                </td>
                <td>{user.email}</td>
                <td>
                  <Badge variant="primary">{getRoleLabel(user.role)}</Badge>
                </td>
                <td>{new Date(user.createdAt).toLocaleDateString('fr-FR')}</td>
                <td className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onEdit(user)}
                      className="p-2 rounded-sf text-primary-500 hover:text-primary-700 hover:bg-primary-50 transition-colors"
                      aria-label="Modifier"
                    >
                      <Edit className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                    <button
                      onClick={() => onDelete(user.id)}
                      className="p-2 rounded-sf text-danger-500 hover:text-danger-700 hover:bg-danger-50 transition-colors"
                      aria-label="Supprimer"
                    >
                      <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && (
          <div className="text-center py-16">
            <p className="text-body text-ink-400">Aucun utilisateur trouvé</p>
          </div>
        )}
      </div>
    </Card>
  )
}
