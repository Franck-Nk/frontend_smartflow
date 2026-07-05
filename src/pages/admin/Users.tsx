import React from 'react'
import { useState } from 'react'
import UserManagement from '../../components/admin/UserManagement'
import { adminService } from '../../services/admin.service'
import { User } from '../../contexts/types'
import toast from 'react-hot-toast'
import Modal from '../../components/common/Modal'
import Button from '../../components/common/Button'

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([])
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Mock data - in real app this would come from API
  React.useEffect(() => {
    adminService.getAllUsers().then(setUsers).catch(() => {
      setUsers([])
    })
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) return
    try {
      await adminService.deleteUser(id)
      setUsers(users.filter(u => u.id !== id))
      toast.success('Utilisateur supprimé')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors de la suppression')
    }
  }

  const handleEdit = (user: User) => {
    setSelectedUser(user)
    setIsModalOpen(true)
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Gestion des utilisateurs</h1>
        <p className="text-gray-600 mt-1">Administrez les comptes utilisateurs de la plateforme</p>
      </div>
      <UserManagement users={users} onDelete={handleDelete} onEdit={handleEdit} />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Modifier l'utilisateur">
        {selectedUser && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" defaultValue={selectedUser.email} className="w-full border border-gray-300 rounded-lg px-3 py-2" disabled />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rôle</label>
              <select
                defaultValue={selectedUser.role}
                onChange={(e) => setSelectedUser({ ...selectedUser, role: e.target.value as any })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              >
                <option value="ADMIN">Administrateur</option>
                <option value="ORGANIZER">Organisateur</option>
                <option value="PARTICIPANT">Participant</option>
              </select>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Annuler</Button>
              <Button onClick={async () => {
                  try {
                    await adminService.updateUser(selectedUser.id, { role: selectedUser.role })
                    setUsers(users.map(u => u.id === selectedUser.id ? selectedUser : u))
                    toast.success('Utilisateur mis à jour')
                    setIsModalOpen(false)
                  } catch (error: any) {
                    toast.error(error.response?.data?.message || 'Erreur')
                  }
                }}>
                  Enregistrer
                </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
