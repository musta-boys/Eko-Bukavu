import Link from 'next/link'
import { 
  Recycle, 
  MapPin, 
  Bell, 
  CreditCard, 
  Users, 
  Leaf, 
  ArrowRight,
  CheckCircle,
  Smartphone,
  Shield
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const features = [
  {
    icon: MapPin,
    title: 'Signalement Geolocalise',
    description: 'Signalez les depots de dechets avec une localisation precise sur la carte de Bukavu.'
  },
  {
    icon: Bell,
    title: 'Notifications Temps Reel',
    description: 'Recevez des alertes sur le statut de vos signalements et les collectes prevues.'
  },
  {
    icon: CreditCard,
    title: 'Paiement Mobile',
    description: 'Payez facilement votre abonnement via M-Pesa, Airtel Money ou Orange Money.'
  },
  {
    icon: Recycle,
    title: 'Suivi des Collectes',
    description: 'Suivez en temps reel le statut de vos demandes de collecte de dechets.'
  }
]

const stats = [
  { value: '15K+', label: 'Utilisateurs Actifs' },
  { value: '50K+', label: 'Dechets Collectes' },
  { value: '3', label: 'Communes Couvertes' },
  { value: '98%', label: 'Satisfaction Client' }
]

const plans = [
  {
    name: 'Basique',
    price: '5,000',
    period: '/mois',
    features: ['Collecte hebdomadaire', 'Signalement illimite', 'Notifications SMS'],
    popular: false
  },
  {
    name: 'Standard',
    price: '10,000',
    period: '/mois',
    features: ['Collecte 2x/semaine', 'Signalement prioritaire', 'Notifications SMS + App', 'Support telephonique'],
    popular: true
  },
  {
    name: 'Premium',
    price: '20,000',
    period: '/mois',
    features: ['Collecte quotidienne', 'Signalement VIP', 'Support 24/7', 'Rapport mensuel', 'Recyclage specialise'],
    popular: false
  }
]

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Eko-Bukavu</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Fonctionnalites</a>
              <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Tarifs</a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">A propos</a>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/auth/login">
                <Button variant="ghost">Connexion</Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button>Commencer</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Recycle className="w-4 h-4" />
              <span>Pour une ville plus propre</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Gestion Intelligente des Dechets a <span className="text-primary">Bukavu</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Signalez les depots sauvages, suivez les collectes en temps reel et contribuez a rendre Bukavu plus propre et plus sain.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth/sign-up">
                <Button size="lg" className="gap-2 text-lg px-8">
                  Rejoindre la communaute
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Decouvrir
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-card border border-border">
                <div className="text-3xl sm:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Fonctionnalites Principales</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Une application complete pour gerer efficacement les dechets dans votre quartier
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Comment ca marche?</h2>
            <p className="mt-4 text-lg text-muted-foreground">Trois etapes simples pour une ville plus propre</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Inscrivez-vous</h3>
              <p className="text-muted-foreground">Creez votre compte gratuitement et choisissez votre plan d&apos;abonnement</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Signalez</h3>
              <p className="text-muted-foreground">Photographiez et geolocalisez les depots de dechets dans votre quartier</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Suivez</h3>
              <p className="text-muted-foreground">Recevez des notifications et suivez la collecte en temps reel</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Tarifs Simples et Transparents</h2>
            <p className="mt-4 text-lg text-muted-foreground">Choisissez le plan adapte a vos besoins</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? 'border-primary border-2 shadow-lg' : 'border-border'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground text-sm font-medium px-4 py-1 rounded-full">
                      Populaire
                    </span>
                  </div>
                )}
                <CardContent className="p-6 pt-8">
                  <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
                  <div className="mt-4 flex items-baseline">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground ml-1">CDF{plan.period}</span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/auth/sign-up" className="block mt-8">
                    <Button className="w-full" variant={plan.popular ? 'default' : 'outline'}>
                      Choisir ce plan
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Notre Mission</h2>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Eko-Bukavu est ne de la volonte de transformer la gestion des dechets a Bukavu. 
                Notre mission est de creer une ville plus propre, plus saine et plus durable pour 
                tous les habitants.
              </p>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Grace a notre plateforme, nous connectons les citoyens, les collecteurs et les 
                autorites locales pour une gestion efficace et transparente des dechets.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">Communaute Active</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">App Mobile PWA</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">Donnees Securisees</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">Impact Ecologique</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl p-8 aspect-square flex items-center justify-center">
              <div className="text-center">
                <Leaf className="w-24 h-24 text-primary mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-foreground">Ensemble pour Bukavu</h3>
                <p className="text-muted-foreground mt-2">Une ville propre commence par nous</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground">
            Pret a rejoindre le mouvement?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Inscrivez-vous gratuitement et contribuez a rendre Bukavu plus propre des aujourd&apos;hui.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth/sign-up">
              <Button size="lg" variant="secondary" className="gap-2 text-lg px-8">
                Creer un compte gratuit
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">Eko-Bukavu</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Gestion intelligente des dechets pour une ville plus propre.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Liens Rapides</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-primary transition-colors">Fonctionnalites</a></li>
                <li><a href="#pricing" className="hover:text-primary transition-colors">Tarifs</a></li>
                <li><a href="#about" className="hover:text-primary transition-colors">A propos</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Conditions d&apos;utilisation</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Politique de confidentialite</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>contact@eko-bukavu.cd</li>
                <li>+243 99 123 4567</li>
                <li>Bukavu, RDC</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Eko-Bukavu. Tous droits reserves.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
