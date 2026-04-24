import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  MapPin,
  CheckCircle,
  Clock,
  Recycle,
  CreditCard
} from 'lucide-react'
import { COMMUNES_BUKAVU } from '@/lib/types'

export default async function StatsPage() {
  const supabase = await createClient()

  // Get all reports
  const { data: reports } = await supabase
    .from('reports')
    .select('*')

  // Get all users
  const { data: profiles } = await supabase
    .from('profiles')
    .select('*')

  // Get all subscriptions
  const { data: subscriptions } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('status', 'active')

  // Calculate stats
  const totalReports = reports?.length || 0
  const pendingReports = reports?.filter(r => r.status === 'pending').length || 0
  const collectedReports = reports?.filter(r => r.status === 'collected').length || 0
  const collectionRate = totalReports > 0 ? Math.round((collectedReports / totalReports) * 100) : 0

  const totalUsers = profiles?.length || 0
  const activeSubscriptions = subscriptions?.length || 0
  const subscriptionRevenue = subscriptions?.reduce((sum, s) => sum + (s.amount || 0), 0) || 0

  // Reports by commune
  const reportsByCommune = COMMUNES_BUKAVU.map(commune => ({
    name: commune,
    count: reports?.filter(r => r.commune === commune).length || 0
  })).sort((a, b) => b.count - a.count)

  // Reports by type
  const wasteTypes = ['organic', 'plastic', 'mixed', 'metal', 'glass', 'electronic', 'hazardous']
  const reportsByType = wasteTypes.map(type => ({
    name: type,
    count: reports?.filter(r => r.waste_type === type).length || 0
  })).sort((a, b) => b.count - a.count)

  // Recent activity (last 7 days)
  const sevenDaysAgo = new Date()
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
  const recentReports = reports?.filter(r => new Date(r.created_at) > sevenDaysAgo).length || 0
  const recentCollections = reports?.filter(r => r.collected_at && new Date(r.collected_at) > sevenDaysAgo).length || 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Statistiques</h1>
        <p className="text-muted-foreground">Apercu des performances de la plateforme</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">{totalReports}</p>
                <p className="text-sm text-muted-foreground">Signalements totaux</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">{collectionRate}%</p>
                <p className="text-sm text-muted-foreground">Taux de collecte</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">{totalUsers}</p>
                <p className="text-sm text-muted-foreground">Utilisateurs</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">{activeSubscriptions}</p>
                <p className="text-sm text-muted-foreground">Abonnes actifs</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity Overview */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Activite recente (7 jours)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-muted">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">Nouveaux signalements</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{recentReports}</p>
              </div>
              <div className="p-4 rounded-lg bg-muted">
                <div className="flex items-center gap-2 mb-2">
                  <Recycle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-muted-foreground">Collectes effectuees</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{recentCollections}</p>
              </div>
            </div>
            <div className="mt-4 p-4 rounded-lg bg-primary/5 border border-primary/10">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Revenus mensuels</span>
                <span className="text-lg font-bold text-primary">
                  {subscriptionRevenue.toLocaleString()} CDF
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-yellow-500" />
              En attente de traitement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-6">
              <p className="text-5xl font-bold text-yellow-500">{pendingReports}</p>
              <p className="text-muted-foreground mt-2">signalements en attente</p>
            </div>
            <div className="mt-4 space-y-2">
              {reportsByCommune.slice(0, 3).map((commune) => (
                <div key={commune.name} className="flex items-center justify-between p-2 rounded bg-muted">
                  <span className="text-sm">{commune.name}</span>
                  <span className="text-sm font-medium">{commune.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Breakdown */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Signalements par commune</CardTitle>
            <CardDescription>Repartition geographique</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {reportsByCommune.map((commune) => {
                const percentage = totalReports > 0 ? Math.round((commune.count / totalReports) * 100) : 0
                return (
                  <div key={commune.name}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span>{commune.name}</span>
                      <span className="font-medium">{commune.count} ({percentage}%)</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Types de dechets</CardTitle>
            <CardDescription>Categories signalees</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {reportsByType.filter(t => t.count > 0).map((type) => {
                const percentage = totalReports > 0 ? Math.round((type.count / totalReports) * 100) : 0
                const labels: Record<string, string> = {
                  organic: 'Organique',
                  plastic: 'Plastique',
                  mixed: 'Mixte',
                  metal: 'Metal',
                  glass: 'Verre',
                  electronic: 'Electronique',
                  hazardous: 'Dangereux'
                }
                return (
                  <div key={type.name}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span>{labels[type.name] || type.name}</span>
                      <span className="font-medium">{type.count} ({percentage}%)</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-chart-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
              {reportsByType.every(t => t.count === 0) && (
                <p className="text-center text-muted-foreground py-4">Aucune donnee disponible</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
