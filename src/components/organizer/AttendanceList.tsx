import React from 'react'
import Card, { CardHeader } from '../common/Card'
import { Registration } from '../../contexts/types'
import { getStatusLabel, getStatusColor, formatDate } from '../../utils/helpers'
import { CheckCircle, XCircle } from 'lucide-react'
import Avatar from '../common/Avatar'
import Badge from '../common/Badge'

interface AttendanceListProps {
  registrations: Registration[]
  title?: string
}

export default function AttendanceList({ registrations, title = 'Liste des présences' }: AttendanceListProps) {
  return (
    <Card hover={false} className="!p-0">
      <CardHeader title={title} />
      <div className="overflow-x-auto">
        <table className="table-premium">
          <thead>
            <tr>
              <th>Participant</th>
              <th>Email</th>
              <th>Inscrit le</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((reg) => (
              <tr key={reg.id}>
                <td>
                  <div className="flex items-center gap-4">
                    <Avatar name={reg.participantName} size="md" />
                    <div className="text-label font-medium text-ink">{reg.participantName}</div>
                  </div>
                </td>
                <td>{reg.participantEmail}</td>
                <td>{formatDate(reg.registeredAt)}</td>
                <td>
                  <div className="flex items-center gap-2">
                    {reg.status === 'ATTENDED' ? (
                      <CheckCircle className="h-5 w-5 text-success-500" strokeWidth={1.75} />
                    ) : (
                      <XCircle className="h-5 w-5 text-ink-300" strokeWidth={1.75} />
                    )}
                    <Badge className={getStatusColor(reg.status)}>
                      {getStatusLabel(reg.status)}
                    </Badge>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {registrations.length === 0 && (
          <div className="text-center py-16">
            <p className="text-body text-ink-400">Aucune inscription pour le moment</p>
          </div>
        )}
      </div>
    </Card>
  )
}
