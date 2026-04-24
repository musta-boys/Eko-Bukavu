'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { 
  MapPin, 
  Camera, 
  Upload, 
  AlertCircle, 
  CheckCircle,
  Locate,
  Trash2
} from 'lucide-react'
import { COMMUNES_BUKAVU, QUARTIERS_BUKAVU, WASTE_TYPE_LABELS, type WasteType } from '@/lib/types'

// Dynamic import for the map to avoid SSR issues
const ReportMap = dynamic(() => import('@/components/dashboard/report-map'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[300px] bg-muted rounded-lg flex items-center justify-center">
      <Spinner className="w-6 h-6" />
    </div>
  )
})

interface LocationData {
  latitude: number
  longitude: number
}

export default function ReportPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [locating, setLocating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  
  const [formData, setFormData] = useState({
    latitude: -2.5083,
    longitude: 28.8608,
    address: '',
    commune: '',
    quartier: '',
    description: '',
    waste_type: 'mixed' as WasteType,
    priority: 'normal',
    estimated_volume: '',
    photo_url: ''
  })

  const handleChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (field === 'commune') {
      setFormData(prev => ({ ...prev, quartier: '' }))
    }
  }

  const handleLocationSelect = useCallback((location: LocationData) => {
    setFormData(prev => ({
      ...prev,
      latitude: location.latitude,
      longitude: location.longitude
    }))
  }, [])

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('La geolocalisation n\'est pas supportee par votre navigateur')
      return
    }

    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData(prev => ({
          ...prev,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        }))
        setLocating(false)
      },
      (err) => {
        setError('Impossible d\'obtenir votre position: ' + err.message)
        setLocating(false)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      setError('Vous devez etre connecte pour signaler')
      setLoading(false)
      return
    }

    const { error: insertError } = await supabase
      .from('reports')
      .insert({
        user_id: user.id,
        latitude: formData.latitude,
        longitude: formData.longitude,
        address: formData.address || null,
        commune: formData.commune || null,
        quartier: formData.quartier || null,
        description: formData.description || null,
        waste_type: formData.waste_type,
        priority: formData.priority,
        estimated_volume: formData.estimated_volume || null,
        photo_url: photoPreview || null, // In production, upload to storage first
        status: 'pending'
      })

    if (insertError) {
      setError('Erreur lors de l\'envoi: ' + insertError.message)
      setLoading(false)
      return
    }

    setSuccess(true)
    setTimeout(() => {
      router.push('/dashboard/my-reports')
    }, 2000)
  }

  const quartiers = formData.commune ? QUARTIERS_BUKAVU[formData.commune] || [] : []

  useEffect(() => {
    getCurrentLocation()
  }, [])

  if (success) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="text-center">
          <CardContent className="py-12">
            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Signalement envoye!</h2>
            <p className="text-muted-foreground mb-4">
              Votre signalement a ete enregistre avec succes. Vous serez notifie de son traitement.
            </p>
            <p className="text-sm text-muted-foreground">Redirection en cours...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Nouveau signalement
          </CardTitle>
          <CardDescription>
            Signalez un depot de dechets dans votre quartier
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Map */}
              <Field>
                <div className="flex items-center justify-between mb-2">
                  <FieldLabel>Localisation</FieldLabel>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={getCurrentLocation}
                    disabled={locating}
                    className="gap-2"
                  >
                    {locating ? <Spinner className="w-4 h-4" /> : <Locate className="w-4 h-4" />}
                    Ma position
                  </Button>
                </div>
                <ReportMap
                  center={[formData.latitude, formData.longitude]}
                  onLocationSelect={handleLocationSelect}
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Cliquez sur la carte ou deplacez le marqueur pour preciser la position
                </p>
              </Field>

              <Field>
                <FieldLabel htmlFor="address">Adresse (optionnel)</FieldLabel>
                <Input
                  id="address"
                  placeholder="Ex: Avenue Lumumba, pres du marche"
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                />
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="commune">Commune</FieldLabel>
                  <Select value={formData.commune} onValueChange={(value) => handleChange('commune', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choisir" />
                    </SelectTrigger>
                    <SelectContent>
                      {COMMUNES_BUKAVU.map((commune) => (
                        <SelectItem key={commune} value={commune}>{commune}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="quartier">Quartier</FieldLabel>
                  <Select 
                    value={formData.quartier} 
                    onValueChange={(value) => handleChange('quartier', value)}
                    disabled={!formData.commune}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Choisir" />
                    </SelectTrigger>
                    <SelectContent>
                      {quartiers.map((quartier) => (
                        <SelectItem key={quartier} value={quartier}>{quartier}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="waste_type">Type de dechets</FieldLabel>
                  <Select value={formData.waste_type} onValueChange={(value) => handleChange('waste_type', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {(Object.entries(WASTE_TYPE_LABELS) as [WasteType, { label: string }][]).map(([key, { label }]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="priority">Priorite</FieldLabel>
                  <Select value={formData.priority} onValueChange={(value) => handleChange('priority', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Basse</SelectItem>
                      <SelectItem value="normal">Normale</SelectItem>
                      <SelectItem value="high">Haute</SelectItem>
                      <SelectItem value="urgent">Urgente</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="estimated_volume">Volume estime (optionnel)</FieldLabel>
                <Input
                  id="estimated_volume"
                  placeholder="Ex: 2 sacs, 1 tonne, petit tas..."
                  value={formData.estimated_volume}
                  onChange={(e) => handleChange('estimated_volume', e.target.value)}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="description">Description (optionnel)</FieldLabel>
                <Textarea
                  id="description"
                  placeholder="Decrivez le depot de dechets..."
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  rows={3}
                />
              </Field>

              {/* Photo Upload */}
              <Field>
                <FieldLabel>Photo (optionnel)</FieldLabel>
                {photoPreview ? (
                  <div className="relative">
                    <img 
                      src={photoPreview} 
                      alt="Preview" 
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2"
                      onClick={() => setPhotoPreview(null)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Camera className="w-8 h-8 text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium text-primary">Cliquez</span> ou glissez une photo
                      </p>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handlePhotoChange}
                    />
                  </label>
                )}
              </Field>

              <Button type="submit" className="w-full gap-2" disabled={loading}>
                {loading ? (
                  <>
                    <Spinner className="w-4 h-4" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    Envoyer le signalement
                  </>
                )}
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
