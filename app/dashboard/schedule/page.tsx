import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Calendar, 
  Clock,
  MapPin,
  Truck
} from 'lucide-react'
import { COMMUNES_BUKAVU } from '@/lib/types'

const DAYS_OF_WEEK = [
  'Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'
]

// Default schedule for Bukavu (demo data)
const DEFAULT_SCHEDULE = [
  { commune: 'Ibanda', day: 1, startTime: '07:00', endTime: '12:00' },
  { commune: 'Ibanda', day: 4, startTime: '07:00', endTime: '12:00' },
  { commune: 'Kadutu', day: 2, startTime: '07:00', endTime: '12:00' },
  { commune: 'Kadutu', day: 5, startTime: '07:00', endTime: '12:00' },
  { commune: 'Bagira', day: 3, startTime: '07:00', endTime: '12:00' },
  { commune: 'Bagira', day: 6, startTime: '07:00', endTime: '12:00' },
]

export default async function SchedulePage() {
  const supabase = await createClient()
  
  const { data: schedules } = await supabase
    .from('collection_schedules')
    .select('*')
    .eq('is_active', true)

  // Use demo data if no schedules exist
  const displaySchedules = schedules && schedules.length > 0 
    ? schedules 
    : DEFAULT_SCHEDULE

  // Group by commune
  const scheduleByCommune = COMMUNES_BUKAVU.reduce((acc, commune) => {
    acc[commune] = displaySchedules.filter((s: { commune: string }) => s.commune === commune)
    return acc
  }, {} as Record<string, typeof displaySchedules>)

  // Get today's collections
  const today = new Date().getDay()
  const todayCollections = displaySchedules.filter((s: { day?: number; day_of_week?: number }) => 
    (s.day !== undefined ? s.day : s.day_of_week) === today
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Planning des collectes</h1>
        <p className="text-muted-foreground">Calendrier des collectes de dechets par commune</p>
      </div>

      {/* Today's Collections */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-primary" />
            Collectes du jour - {DAYS_OF_WEEK[today]}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {todayCollections.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {todayCollections.map((schedule: { commune: string; startTime?: string; start_time?: string; endTime?: string; end_time?: string }, index: number) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-background">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{schedule.commune}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {schedule.startTime || schedule.start_time} - {schedule.endTime || schedule.end_time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">
              Pas de collecte prevue aujourd&apos;hui
            </p>
          )}
        </CardContent>
      </Card>

      {/* Weekly Schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Programme hebdomadaire
          </CardTitle>
          <CardDescription>
            Horaires de collecte par commune
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {COMMUNES_BUKAVU.map((commune) => {
              const communeSchedules = scheduleByCommune[commune] || []
              
              return (
                <div key={commune} className="border-b border-border pb-4 last:border-0 last:pb-0">
                  <h3 className="font-semibold text-foreground flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-primary" />
                    {commune}
                  </h3>
                  {communeSchedules.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {communeSchedules.map((schedule: { day?: number; day_of_week?: number; startTime?: string; start_time?: string; endTime?: string; end_time?: string; quartier?: string }, index: number) => {
                        const dayIndex = schedule.day !== undefined ? schedule.day : schedule.day_of_week
                        return (
                          <div 
                            key={index} 
                            className={`p-3 rounded-lg ${dayIndex === today ? 'bg-primary/10 border border-primary/20' : 'bg-muted'}`}
                          >
                            <p className="font-medium text-foreground">
                              {DAYS_OF_WEEK[dayIndex || 0]}
                            </p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {schedule.startTime || schedule.start_time} - {schedule.endTime || schedule.end_time}
                            </p>
                            {schedule.quartier && (
                              <p className="text-xs text-muted-foreground mt-1">
                                Quartier: {schedule.quartier}
                              </p>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">Aucun horaire defini</p>
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-primary/10 border border-primary/20" />
              <span className="text-muted-foreground">Collecte du jour</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-muted" />
              <span className="text-muted-foreground">Autres jours</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Horaires: 07h00 - 12h00 (matin)</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
