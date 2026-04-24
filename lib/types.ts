export type UserRole = 'citizen' | 'collector' | 'admin'

export type ReportStatus = 'pending' | 'assigned' | 'in_progress' | 'collected' | 'cancelled'

export type ReportPriority = 'low' | 'normal' | 'high' | 'urgent'

export type WasteType = 'organic' | 'plastic' | 'metal' | 'glass' | 'electronic' | 'hazardous' | 'mixed'

export type SubscriptionPlan = 'basic' | 'standard' | 'premium'

export type SubscriptionStatus = 'active' | 'pending' | 'expired' | 'cancelled'

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded'

export type PaymentMethod = 'mpesa' | 'airtel_money' | 'orange_money' | 'cash'

export type NotificationType = 'info' | 'success' | 'warning' | 'error'

export interface Profile {
  id: string
  full_name: string | null
  phone: string | null
  role: UserRole
  commune: string | null
  quartier: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface Report {
  id: string
  user_id: string
  latitude: number
  longitude: number
  address: string | null
  commune: string | null
  quartier: string | null
  description: string | null
  photo_url: string | null
  status: ReportStatus
  priority: ReportPriority
  waste_type: WasteType
  estimated_volume: string | null
  assigned_collector_id: string | null
  collected_at: string | null
  created_at: string
  updated_at: string
}

export interface Subscription {
  id: string
  user_id: string
  plan_type: SubscriptionPlan
  status: SubscriptionStatus
  amount: number
  currency: string
  payment_method: string | null
  payment_reference: string | null
  start_date: string
  end_date: string | null
  auto_renew: boolean
  created_at: string
  updated_at: string
}

export interface Payment {
  id: string
  subscription_id: string | null
  user_id: string
  amount: number
  currency: string
  payment_method: string
  payment_reference: string | null
  phone_number: string | null
  status: PaymentStatus
  created_at: string
}

export interface CollectionSchedule {
  id: string
  collector_id: string
  commune: string
  quartier: string | null
  day_of_week: number
  start_time: string | null
  end_time: string | null
  is_active: boolean
  created_at: string
}

export interface Notification {
  id: string
  user_id: string
  title: string
  message: string
  type: NotificationType
  is_read: boolean
  link: string | null
  created_at: string
}

// Communes de Bukavu
export const COMMUNES_BUKAVU = [
  'Ibanda',
  'Kadutu', 
  'Bagira'
] as const

// Quartiers par commune
export const QUARTIERS_BUKAVU: Record<string, string[]> = {
  'Ibanda': ['Panzi', 'Ndendere', 'Nyalukemba', 'Labotte', 'Muhungu', 'Essence', 'Cimpunda'],
  'Kadutu': ['Nyamugo', 'Kasali', 'Mosala', 'Karhale', 'Nyakaliba', 'Chai'],
  'Bagira': ['Lumumba', 'Nyakavogo', 'Kasha', 'Ciriri', 'Mulwa']
}

// Plans d'abonnement
export const SUBSCRIPTION_PLANS = [
  {
    id: 'basic',
    name: 'Basique',
    price: 5000,
    currency: 'CDF',
    features: [
      'Collecte hebdomadaire',
      'Signalement illimite',
      'Notifications SMS'
    ],
    collectionsPerMonth: 4
  },
  {
    id: 'standard', 
    name: 'Standard',
    price: 10000,
    currency: 'CDF',
    features: [
      'Collecte 2x/semaine',
      'Signalement prioritaire',
      'Notifications SMS + App',
      'Support telephonique'
    ],
    collectionsPerMonth: 8,
    popular: true
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 20000,
    currency: 'CDF',
    features: [
      'Collecte quotidienne',
      'Signalement VIP',
      'Support 24/7',
      'Rapport mensuel',
      'Recyclage specialise'
    ],
    collectionsPerMonth: 30
  }
]

// Types de dechets avec labels
export const WASTE_TYPE_LABELS: Record<WasteType, { label: string; color: string; icon: string }> = {
  organic: { label: 'Organique', color: 'bg-green-500', icon: 'leaf' },
  plastic: { label: 'Plastique', color: 'bg-blue-500', icon: 'package' },
  metal: { label: 'Metal', color: 'bg-gray-500', icon: 'cog' },
  glass: { label: 'Verre', color: 'bg-cyan-500', icon: 'wine' },
  electronic: { label: 'Electronique', color: 'bg-purple-500', icon: 'cpu' },
  hazardous: { label: 'Dangereux', color: 'bg-red-500', icon: 'alert-triangle' },
  mixed: { label: 'Mixte', color: 'bg-yellow-500', icon: 'layers' }
}

// Status avec labels
export const STATUS_LABELS: Record<ReportStatus, { label: string; color: string }> = {
  pending: { label: 'En attente', color: 'bg-yellow-500' },
  assigned: { label: 'Assigne', color: 'bg-blue-500' },
  in_progress: { label: 'En cours', color: 'bg-orange-500' },
  collected: { label: 'Collecte', color: 'bg-green-500' },
  cancelled: { label: 'Annule', color: 'bg-red-500' }
}

export const PRIORITY_LABELS: Record<ReportPriority, { label: string; color: string }> = {
  low: { label: 'Basse', color: 'bg-gray-400' },
  normal: { label: 'Normale', color: 'bg-blue-400' },
  high: { label: 'Haute', color: 'bg-orange-400' },
  urgent: { label: 'Urgente', color: 'bg-red-500' }
}
