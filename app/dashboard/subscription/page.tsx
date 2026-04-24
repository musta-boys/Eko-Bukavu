'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Spinner } from '@/components/ui/spinner'
import { 
  CheckCircle, 
  CreditCard, 
  Phone,
  AlertCircle,
  Smartphone
} from 'lucide-react'
import { SUBSCRIPTION_PLANS } from '@/lib/types'

type PaymentMethod = 'mpesa' | 'airtel_money' | 'orange_money'

const PAYMENT_METHODS = [
  { id: 'mpesa', name: 'M-Pesa', color: 'bg-green-600' },
  { id: 'airtel_money', name: 'Airtel Money', color: 'bg-red-600' },
  { id: 'orange_money', name: 'Orange Money', color: 'bg-orange-500' }
]

export default function SubscriptionPage() {
  const router = useRouter()
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null)
  const [phoneNumber, setPhoneNumber] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [step, setStep] = useState<'plan' | 'payment' | 'confirm'>('plan')

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId)
    setStep('payment')
  }

  const handlePayment = async () => {
    if (!selectedPlan || !paymentMethod || !phoneNumber) {
      setError('Veuillez remplir tous les champs')
      return
    }

    setLoading(true)
    setError(null)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      setError('Vous devez etre connecte')
      setLoading(false)
      return
    }

    const plan = SUBSCRIPTION_PLANS.find(p => p.id === selectedPlan)
    if (!plan) {
      setError('Plan invalide')
      setLoading(false)
      return
    }

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Create subscription
    const endDate = new Date()
    endDate.setMonth(endDate.getMonth() + 1)

    const { error: subError } = await supabase
      .from('subscriptions')
      .insert({
        user_id: user.id,
        plan_type: selectedPlan,
        status: 'active',
        amount: plan.price,
        currency: 'CDF',
        payment_method: paymentMethod,
        payment_reference: `PAY-${Date.now()}`,
        start_date: new Date().toISOString().split('T')[0],
        end_date: endDate.toISOString().split('T')[0],
        auto_renew: false
      })

    if (subError) {
      setError('Erreur lors de la souscription: ' + subError.message)
      setLoading(false)
      return
    }

    // Create payment record
    await supabase
      .from('payments')
      .insert({
        user_id: user.id,
        amount: plan.price,
        currency: 'CDF',
        payment_method: paymentMethod,
        phone_number: phoneNumber,
        payment_reference: `PAY-${Date.now()}`,
        status: 'completed'
      })

    setSuccess(true)
    setTimeout(() => {
      router.push('/dashboard')
      router.refresh()
    }, 3000)
  }

  if (success) {
    return (
      <div className="max-w-lg mx-auto">
        <Card className="text-center">
          <CardContent className="py-12">
            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Paiement reussi!</h2>
            <p className="text-muted-foreground mb-4">
              Votre abonnement a ete active avec succes. Merci de contribuer a une ville plus propre!
            </p>
            <p className="text-sm text-muted-foreground">Redirection vers le tableau de bord...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Abonnement</h1>
        <p className="text-muted-foreground">Choisissez le plan adapte a vos besoins</p>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-center gap-2 py-4">
        {['plan', 'payment', 'confirm'].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step === s ? 'bg-primary text-primary-foreground' :
              ['plan', 'payment', 'confirm'].indexOf(step) > i ? 'bg-green-500 text-white' :
              'bg-muted text-muted-foreground'
            }`}>
              {['plan', 'payment', 'confirm'].indexOf(step) > i ? <CheckCircle className="w-4 h-4" /> : i + 1}
            </div>
            {i < 2 && <div className={`w-12 h-1 rounded ${
              ['plan', 'payment', 'confirm'].indexOf(step) > i ? 'bg-green-500' : 'bg-muted'
            }`} />}
          </div>
        ))}
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Step 1: Choose Plan */}
      {step === 'plan' && (
        <div className="grid md:grid-cols-3 gap-6">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <Card 
              key={plan.id} 
              className={`relative cursor-pointer transition-all hover:border-primary ${
                plan.popular ? 'border-primary border-2 shadow-lg' : ''
              } ${selectedPlan === plan.id ? 'ring-2 ring-primary' : ''}`}
              onClick={() => handleSelectPlan(plan.id)}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                    Populaire
                  </span>
                </div>
              )}
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>
                  <span className="text-3xl font-bold text-foreground">{plan.price.toLocaleString()}</span>
                  <span className="text-muted-foreground"> CDF/mois</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full mt-6" 
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  Choisir ce plan
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Step 2: Payment Method */}
      {step === 'payment' && selectedPlan && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Mode de paiement
            </CardTitle>
            <CardDescription>
              Choisissez votre methode de paiement mobile
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              {PAYMENT_METHODS.map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setPaymentMethod(method.id as PaymentMethod)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    paymentMethod === method.id 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className={`w-10 h-10 ${method.color} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                    <Smartphone className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm font-medium text-center">{method.name}</p>
                </button>
              ))}
            </div>

            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="phone">Numero de telephone</FieldLabel>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+243 99 123 4567"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </Field>
            </FieldGroup>

            <div className="p-4 rounded-lg bg-muted">
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Plan selectionne</span>
                <span className="font-medium capitalize">{selectedPlan}</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">
                  {SUBSCRIPTION_PLANS.find(p => p.id === selectedPlan)?.price.toLocaleString()} CDF
                </span>
              </div>
            </div>

            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setStep('plan')} className="flex-1">
                Retour
              </Button>
              <Button 
                onClick={handlePayment} 
                disabled={!paymentMethod || !phoneNumber || loading}
                className="flex-1"
              >
                {loading ? (
                  <>
                    <Spinner className="mr-2" />
                    Traitement...
                  </>
                ) : (
                  'Payer maintenant'
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
