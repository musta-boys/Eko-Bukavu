import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { 
  MapPin, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Plus,
  ArrowRight,
  TrendingUp,
  Recycle
} from 'lucide-react'
import { STATUS_LABELS } from '@/lib/types'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Get user profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user?.id)
    .single()

  // Get user reports stats
  const { data: reports } = await supabase
    .from('reports')
    .select('*')
    .eq('user_id', user?.id)
    .order('created_at', { ascending: false })

  const stats = {
    total: reports?.length || 0,
    pending: reports?.filter(r => r.status === 'pending').length || 0,
    inProgress: reports?.filter(r => ['assigned', 'in_progress'].includes(r.status)).length || 0,
    collected: reports?.filter(r => r.status === 'collected').length || 0
  }

  const recentReports = reports?.slice(0, 5) || []

  // Get subscription
  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', user?.id)
    .eq('status', 'active')
    .single()

  const isAdmin = profile?.role === 'admin'

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Bonjour, {profile?.full_name?.split(' ')[0] || 'Utilisateur'}
          </h1>
          <p className="text-muted-foreground">
            Voici un apercu de vos activites sur Eko-Bukavu
          </p>
        </div>
        <Link href="/dashboard/report">
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Nouveau signalement
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total signalements</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-yellow-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.pending}</p>
                <p className="text-xs text-muted-foreground">En attente</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.inProgress}</p>
                <p className="text-xs text-muted-foreground">En cours</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.collected}</p>
                <p className="text-xs text-muted-foreground">Collectes</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Reports */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Signalements recents</CardTitle>
              <CardDescription>Vos derniers signalements</CardDescription>
            </div>
            <Link href="/dashboard/my-reports">
              <Button variant="ghost" size="sm" className="gap-1">
                Voir tout
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {recentReports.length === 0 ? (
              <div className="text-center py-8">
                <Recycle className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                <p className="text-muted-foreground">Aucun signalement pour le moment</p>
                <Link href="/dashboard/report" className="mt-4 inline-block">
                  <Button size="sm" className="gap-2">
                    <Plus className="w-4 h-4" />
                    Creer un signalement
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {recentReports.map((report) => (
                  <div
                    key={report.id}
                    className="flex items-center gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className={`w-2 h-2 rounded-full ${STATUS_LABELS[report.status as keyof typeof STATUS_LABELS]?.color || 'bg-gray-400'}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {report.address || `${report.commune}, ${report.quartier}`}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(report.created_at).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      report.status === 'collected' ? 'bg-green-500/10 text-green-600' :
                      report.status === 'pending' ? 'bg-yellow-500/10 text-yellow-600' :
                      'bg-blue-500/10 text-blue-600'
                    }`}>
                      {STATUS_LABELS[report.status as keyof typeof STATUS_LABELS]?.label || report.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Subscription Card */}
        <Card>
          <CardHeader>
            <CardTitle>Mon abonnement</CardTitle>
            <CardDescription>Gerez votre plan</CardDescription>
          </CardHeader>
          <CardContent>
            {subscription ? (
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground capitalize">
                      Plan {subscription.plan_type}
                    </span>
                    <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-600">
                      Actif
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-primary">
                    {subscription.amount.toLocaleString()} <span className="text-sm font-normal">CDF/mois</span>
                  </p>
                </div>
                <div className="text-sm text-muted-foreground">
                  <p>Renouvellement: {subscription.end_date ? new Date(subscription.end_date).toLocaleDateString('fr-FR') : 'Automatique'}</p>
                </div>
                <Link href="/dashboard/subscription">
                  <Button variant="outline" className="w-full gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Gerer l&apos;abonnement
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="text-center py-4">
                <p className="text-muted-foreground mb-4">Pas d&apos;abonnement actif</p>
                <Link href="/dashboard/subscription">
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    S&apos;abonner
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Admin Quick Stats */}
      {isAdmin && (
        <Card>
          <CardHeader>
            <CardTitle>Vue administrateur</CardTitle>
            <CardDescription>Statistiques globales de la plateforme</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link href="/dashboard/map" className="p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
                <MapPin className="w-6 h-6 text-primary mb-2" />
                <p className="text-sm font-medium">Carte des signalements</p>
              </Link>
              <Link href="/dashboard/reports" className="p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
                <CheckCircle className="w-6 h-6 text-primary mb-2" />
                <p className="text-sm font-medium">Gerer les signalements</p>
              </Link>
              <Link href="/dashboard/users" className="p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
                <AlertTriangle className="w-6 h-6 text-primary mb-2" />
                <p className="text-sm font-medium">Utilisateurs</p>
              </Link>
              <Link href="/dashboard/stats" className="p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
                <TrendingUp className="w-6 h-6 text-primary mb-2" />
                <p className="text-sm font-medium">Statistiques</p>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
