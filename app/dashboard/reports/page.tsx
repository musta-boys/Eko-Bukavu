'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { 
  MapPin, 
  Filter,
  RefreshCw,
  CheckCircle,
  Clock,
  AlertTriangle,
  Eye,
  Truck
} from 'lucide-react'
import { COMMUNES_BUKAVU, STATUS_LABELS, WASTE_TYPE_LABELS, type Report, type ReportStatus, type WasteType } from '@/lib/types'

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [communeFilter, setCommuneFilter] = useState<string>('all')

  const fetchReports = async () => {
    setLoading(true)
    const supabase = createClient()
    
    let query = supabase.from('reports').select('*').order('created_at', { ascending: false })
    
    if (statusFilter !== 'all') {
      query = query.eq('status', statusFilter)
    }
    if (communeFilter !== 'all') {
      query = query.eq('commune', communeFilter)
    }

    const { data } = await query
    setReports(data || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchReports()
  }, [statusFilter, communeFilter])

  const updateStatus = async (reportId: string, newStatus: ReportStatus) => {
    setUpdating(reportId)
    const supabase = createClient()
    
    const updates: Record<string, unknown> = { status: newStatus }
    if (newStatus === 'collected') {
      updates.collected_at = new Date().toISOString()
    }

    await supabase
      .from('reports')
      .update(updates)
      .eq('id', reportId)

    await fetchReports()
    setUpdating(null)
  }

  const getStatusIcon = (status: ReportStatus) => {
    switch (status) {
      case 'pending': return Clock
      case 'assigned': return Eye
      case 'in_progress': return Truck
      case 'collected': return CheckCircle
      default: return AlertTriangle
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Gestion des signalements</h1>
          <p className="text-muted-foreground">Administrez tous les signalements de la plateforme</p>
        </div>
        <Button variant="outline" onClick={fetchReports} disabled={loading} className="gap-2">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Actualiser
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">Filtres:</span>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                {Object.entries(STATUS_LABELS).map(([key, { label }]) => (
                  <SelectItem key={key} value={key}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={communeFilter} onValueChange={setCommuneFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Commune" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les communes</SelectItem>
                {COMMUNES_BUKAVU.map((commune) => (
                  <SelectItem key={commune} value={commune}>{commune}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="text-sm text-muted-foreground ml-auto">
              {reports.length} signalement(s)
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Reports List */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Spinner className="w-8 h-8" />
        </div>
      ) : reports.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground">Aucun signalement trouve</h3>
            <p className="text-muted-foreground">Modifiez les filtres pour voir plus de resultats</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {reports.map((report) => {
            const StatusIcon = getStatusIcon(report.status as ReportStatus)
            const statusInfo = STATUS_LABELS[report.status as ReportStatus]
            const wasteInfo = WASTE_TYPE_LABELS[report.waste_type as WasteType]

            return (
              <Card key={report.id}>
                <CardContent className="p-4">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Left: Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                          report.status === 'collected' ? 'bg-green-500/10 text-green-600' :
                          report.status === 'pending' ? 'bg-yellow-500/10 text-yellow-600' :
                          report.status === 'cancelled' ? 'bg-red-500/10 text-red-600' :
                          'bg-blue-500/10 text-blue-600'
                        }`}>
                          <StatusIcon className="w-3 h-3" />
                          {statusInfo?.label}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${wasteInfo?.color} text-white`}>
                          {wasteInfo?.label}
                        </span>
                        {report.priority === 'urgent' && (
                          <span className="text-xs px-2 py-1 rounded-full bg-red-500 text-white">
                            Urgent
                          </span>
                        )}
                      </div>
                      
                      <h3 className="font-medium text-foreground flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                        {report.address || `${report.commune || 'Non specifie'}, ${report.quartier || ''}`}
                      </h3>
                      
                      {report.description && (
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                          {report.description}
                        </p>
                      )}
                      
                      <p className="text-xs text-muted-foreground mt-2">
                        {new Date(report.created_at).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {report.status === 'pending' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateStatus(report.id, 'assigned')}
                          disabled={updating === report.id}
                        >
                          {updating === report.id ? <Spinner className="w-4 h-4" /> : 'Assigner'}
                        </Button>
                      )}
                      {report.status === 'assigned' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateStatus(report.id, 'in_progress')}
                          disabled={updating === report.id}
                        >
                          {updating === report.id ? <Spinner className="w-4 h-4" /> : 'Demarrer'}
                        </Button>
                      )}
                      {(report.status === 'assigned' || report.status === 'in_progress') && (
                        <Button 
                          size="sm"
                          onClick={() => updateStatus(report.id, 'collected')}
                          disabled={updating === report.id}
                          className="gap-1"
                        >
                          {updating === report.id ? <Spinner className="w-4 h-4" /> : (
                            <>
                              <CheckCircle className="w-4 h-4" />
                              Collecter
                            </>
                          )}
                        </Button>
                      )}
                      {report.status === 'collected' && (
                        <span className="text-xs text-green-600 font-medium">
                          Collecte le {report.collected_at ? new Date(report.collected_at).toLocaleDateString('fr-FR') : ''}
                        </span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
