import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Settings, 
  Bell,
  Shield,
  Smartphone,
  Globe,
  HelpCircle
} from 'lucide-react'

export default async function SettingsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user?.id)
    .single()

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Parametres</h1>
        <p className="text-muted-foreground">Configurez votre experience Eko-Bukavu</p>
      </div>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            Notifications
          </CardTitle>
          <CardDescription>
            Gerez vos preferences de notification
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-foreground">Notifications push</p>
                <p className="text-sm text-muted-foreground">Recevoir des notifications dans l&apos;app</p>
              </div>
              <div className="w-12 h-6 rounded-full bg-primary relative">
                <div className="w-5 h-5 rounded-full bg-white absolute top-0.5 right-0.5" />
              </div>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-foreground">Notifications SMS</p>
                <p className="text-sm text-muted-foreground">Recevoir des SMS pour les mises a jour importantes</p>
              </div>
              <div className="w-12 h-6 rounded-full bg-muted relative">
                <div className="w-5 h-5 rounded-full bg-white absolute top-0.5 left-0.5 shadow" />
              </div>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-foreground">Rappels de collecte</p>
                <p className="text-sm text-muted-foreground">Rappel la veille d&apos;une collecte programmee</p>
              </div>
              <div className="w-12 h-6 rounded-full bg-primary relative">
                <div className="w-5 h-5 rounded-full bg-white absolute top-0.5 right-0.5" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Privacy */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Confidentialite
          </CardTitle>
          <CardDescription>
            Controlez vos donnees et votre vie privee
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-foreground">Position visible</p>
                <p className="text-sm text-muted-foreground">Permettre a l&apos;app d&apos;acceder a votre position</p>
              </div>
              <div className="w-12 h-6 rounded-full bg-primary relative">
                <div className="w-5 h-5 rounded-full bg-white absolute top-0.5 right-0.5" />
              </div>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-foreground">Partage de donnees</p>
                <p className="text-sm text-muted-foreground">Partager des donnees anonymes pour ameliorer le service</p>
              </div>
              <div className="w-12 h-6 rounded-full bg-muted relative">
                <div className="w-5 h-5 rounded-full bg-white absolute top-0.5 left-0.5 shadow" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* App Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-primary" />
            Application
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">Version</span>
              <span className="font-medium">1.0.0</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-muted-foreground">Langue</span>
              <span className="font-medium flex items-center gap-1">
                <Globe className="w-4 h-4" />
                Francais
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-muted-foreground">Derniere mise a jour</span>
              <span className="font-medium">Avril 2024</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Help */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-primary" />
            Aide et Support
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <a href="#" className="block p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
              <p className="font-medium text-foreground">Centre d&apos;aide</p>
              <p className="text-sm text-muted-foreground">FAQ et guides d&apos;utilisation</p>
            </a>
            <a href="#" className="block p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
              <p className="font-medium text-foreground">Contacter le support</p>
              <p className="text-sm text-muted-foreground">Envoyer un message a notre equipe</p>
            </a>
            <a href="#" className="block p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
              <p className="font-medium text-foreground">Signaler un probleme</p>
              <p className="text-sm text-muted-foreground">Nous aider a ameliorer l&apos;application</p>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
