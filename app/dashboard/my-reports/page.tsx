import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  MapPin, 
  Plus, 
  Calendar,
  Trash2,
  Clock,
  CheckCircle,
  AlertTriangle,
  FileText
} from 'lucide-react'
import { STATUS_LABELS, WASTE_TYPE_LABELS, type ReportStatus, type WasteType } from '@/lib/types'

export default async function MyReportsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: reports } = await supabase
    .from('reports')
    .select('*')
    .eq('user_id', user?.id)
    .order('created_at', { ascending: false })

  const getStatusIcon = (status: ReportStatus) => {
    switch (status) {
      case 'pending': return Clock
      case 'assigned': return AlertTriangle
      case 'in_progress': return AlertTriangle
      case 'collected': return CheckCircle
      default: return FileText
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Mes signalements</h1>
          <p className="text-muted-foreground">Historique de vos signalements de dechets</p>
        </div>
        <Link href="/dashboard/report">
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Nouveau signalement
          </Button>
        </Link>
      </div>

      {reports && reports.length > 0 ? (
        <div className="grid gap-4">
          {reports.map((report) => {
            const StatusIcon = getStatusIcon(report.status as ReportStatus)
            const statusInfo = STATUS_LABELS[report.status as ReportStatus]
            const wasteInfo = WASTE_TYPE_LABELS[report.waste_type as WasteType]

            return (
              <Card key={report.id} className="overflow-hidden">
                <div className="flex flex-col sm:flex-row">
                  {report.photo_url && (
                    <div className="sm:w-48 h-32 sm:h-auto">
                      <img
                        src={report.photo_url}
                        alt="Photo du signalement"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardContent className="flex-1 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                            report.status === 'collected' ? 'bg-green-500/10 text-green-600' :
                            report.status === 'pending' ? 'bg-yellow-500/10 text-yellow-600' :
                            report.status === 'cancelled' ? 'bg-red-500/10 text-red-600' :
                            'bg-blue-500/10 text-blue-600'
                          }`}>
                            <StatusIcon className="w-3 h-3" />
                            {statusInfo?.label || report.status}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${wasteInfo?.color} text-white`}>
                            {wasteInfo?.label || report.waste_type}
                          </span>
                        </div>
                        
                        <h3 className="font-medium text-foreground flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="truncate">
                            {report.address || `${report.commune || 'Non specifie'}, ${report.quartier || ''}`}
                          </span>
                        </h3>
                        
                        {report.description && (
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {report.description}
                          </p>
                        )}
                        
                        <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(report.created_at).toLocaleDateString('fr-FR', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                          {report.estimated_volume && (
                            <span className="flex items-center gap-1">
                              <Trash2 className="w-3 h-3" />
                              {report.estimated_volume}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {report.status === 'collected' && report.collected_at && (
                        <div className="text-right text-xs">
                          <p className="text-green-600 font-medium">Collecte</p>
                          <p className="text-muted-foreground">
                            {new Date(report.collected_at).toLocaleDateString('fr-FR')}
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </div>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">Aucun signalement</h3>
            <p className="text-muted-foreground mb-6">
              Vous n&apos;avez pas encore fait de signalement de dechets
            </p>
            <Link href="/dashboard/report">
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Creer mon premier signalement
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
