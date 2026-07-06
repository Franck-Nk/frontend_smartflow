import React from 'react'
import { useState } from 'react'
import UserManagement from '../../components/admin/UserManagement'
import PageHeader from '../../components/common/PageHeader'
import { adminService } from '../../services/admin.service'
import { User } from '../../contexts/types'
import toast from 'react-hot-toast'
import Modal from '../../components/common/Modal'
import Button from '../../components/common/Button'
import Input, { Select } from '../../components/common/Input'

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([])
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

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
    <div className="page-container">
      <PageHeader
        title="Gestion des utilisateurs"
        subtitle="Administrez les comptes utilisateurs de la plateforme"
      />
      <UserManagement users={users} onDelete={handleDelete} onEdit={handleEdit} />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Modifier l'utilisateur">
        {selectedUser && (
          <div className="space-y-5">
            <Input
              label="Email"
              type="email"
              defaultValue={selectedUser.email}
              disabled
            />
            <Select
              label="Rôle"
              defaultValue={selectedUser.role}
              onChange={(e) => setSelectedUser({ ...selectedUser, role: e.target.value as User['role'] })}
              options={[
                { value: 'ADMIN', label: 'Administrateur' },
                { value: 'ORGANIZER', label: 'Organisateur' },
                { value: 'PARTICIPANT', label: 'Participant' },
              ]}
            />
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
