import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Bell, 
  CheckCircle, 
  AlertTriangle, 
  Info,
  AlertCircle,
  Clock
} from 'lucide-react'
import type { NotificationType } from '@/lib/types'

export default async function NotificationsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: notifications } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', user?.id)
    .order('created_at', { ascending: false })

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case 'success': return CheckCircle
      case 'warning': return AlertTriangle
      case 'error': return AlertCircle
      default: return Info
    }
  }

  const getColor = (type: NotificationType) => {
    switch (type) {
      case 'success': return 'text-green-500 bg-green-500/10'
      case 'warning': return 'text-yellow-500 bg-yellow-500/10'
      case 'error': return 'text-red-500 bg-red-500/10'
      default: return 'text-blue-500 bg-blue-500/10'
    }
  }

  // Demo notifications if none exist
  const demoNotifications = [
    {
      id: '1',
      title: 'Bienvenue sur Eko-Bukavu!',
      message: 'Merci de rejoindre notre communaute. Commencez par creer votre premier signalement.',
      type: 'info' as NotificationType,
      is_read: false,
      created_at: new Date().toISOString()
    },
    {
      id: '2',
      title: 'Conseil du jour',
      message: 'Triez vos dechets organiques separement pour faciliter le compostage.',
      type: 'success' as NotificationType,
      is_read: true,
      created_at: new Date(Date.now() - 86400000).toISOString()
    }
  ]

  const displayNotifications = notifications && notifications.length > 0 ? notifications : demoNotifications

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
        <p className="text-muted-foreground">Restez informe de l&apos;etat de vos signalements</p>
      </div>

      <div className="space-y-3">
        {displayNotifications.map((notification) => {
          const Icon = getIcon(notification.type)
          const colorClass = getColor(notification.type)

          return (
            <Card 
              key={notification.id} 
              className={`transition-colors ${!notification.is_read ? 'bg-primary/5 border-primary/20' : ''}`}
            >
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-medium text-foreground">{notification.title}</h3>
                      {!notification.is_read && (
                        <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                    <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {new Date(notification.created_at).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {(!notifications || notifications.length === 0) && (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Bell className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">Pas de nouvelles notifications</h3>
            <p className="text-muted-foreground">
              Vous recevrez des notifications sur vos signalements et collectes ici
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
