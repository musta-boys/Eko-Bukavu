'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { 
  Users, 
  RefreshCw,
  User,
  Shield,
  Truck,
  Filter,
  Mail,
  Phone,
  MapPin
} from 'lucide-react'
import type { Profile, UserRole } from '@/lib/types'

export default function UsersPage() {
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)
  const [roleFilter, setRoleFilter] = useState<string>('all')

  const fetchUsers = async () => {
    setLoading(true)
    const supabase = createClient()
    
    let query = supabase.from('profiles').select('*').order('created_at', { ascending: false })
    
    if (roleFilter !== 'all') {
      query = query.eq('role', roleFilter)
    }

    const { data } = await query
    setProfiles(data || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchUsers()
  }, [roleFilter])

  const updateRole = async (userId: string, newRole: UserRole) => {
    setUpdating(userId)
    const supabase = createClient()
    
    await supabase
      .from('profiles')
      .update({ role: newRole })
      .eq('id', userId)

    await fetchUsers()
    setUpdating(null)
  }

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case 'admin': return Shield
      case 'collector': return Truck
      default: return User
    }
  }

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'admin': return 'bg-purple-500/10 text-purple-600'
      case 'collector': return 'bg-blue-500/10 text-blue-600'
      default: return 'bg-gray-500/10 text-gray-600'
    }
  }

  const stats = {
    total: profiles.length,
    citizens: profiles.filter(p => p.role === 'citizen').length,
    collectors: profiles.filter(p => p.role === 'collector').length,
    admins: profiles.filter(p => p.role === 'admin').length
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Utilisateurs</h1>
          <p className="text-muted-foreground">Gerez les utilisateurs de la plateforme</p>
        </div>
        <Button variant="outline" onClick={fetchUsers} disabled={loading} className="gap-2">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Actualiser
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-500/10 flex items-center justify-center">
                <User className="w-5 h-5 text-gray-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.citizens}</p>
                <p className="text-xs text-muted-foreground">Citoyens</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Truck className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.collectors}</p>
                <p className="text-xs text-muted-foreground">Collecteurs</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.admins}</p>
                <p className="text-xs text-muted-foreground">Admins</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">Filtrer par role:</span>
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les roles</SelectItem>
                <SelectItem value="citizen">Citoyens</SelectItem>
                <SelectItem value="collector">Collecteurs</SelectItem>
                <SelectItem value="admin">Administrateurs</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users List */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Spinner className="w-8 h-8" />
        </div>
      ) : profiles.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground">Aucun utilisateur trouve</h3>
            <p className="text-muted-foreground">Modifiez les filtres pour voir plus de resultats</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {profiles.map((profile) => {
            const RoleIcon = getRoleIcon(profile.role)
            const roleColor = getRoleColor(profile.role)

            return (
              <Card key={profile.id}>
                <CardContent className="p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    {/* Avatar & Info */}
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                        <span className="text-lg font-medium text-primary-foreground">
                          {profile.full_name?.charAt(0)?.toUpperCase() || 'U'}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-medium text-foreground truncate">
                          {profile.full_name || 'Utilisateur'}
                        </h3>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          {profile.phone && (
                            <span className="flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              {profile.phone}
                            </span>
                          )}
                          {profile.commune && (
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {profile.commune}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Role Badge & Actions */}
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${roleColor}`}>
                        <RoleIcon className="w-3 h-3" />
                        {profile.role === 'admin' ? 'Admin' : profile.role === 'collector' ? 'Collecteur' : 'Citoyen'}
                      </span>
                      
                      <Select 
                        value={profile.role} 
                        onValueChange={(value) => updateRole(profile.id, value as UserRole)}
                        disabled={updating === profile.id}
                      >
                        <SelectTrigger className="w-32">
                          {updating === profile.id ? (
                            <Spinner className="w-4 h-4" />
                          ) : (
                            <SelectValue />
                          )}
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="citizen">Citoyen</SelectItem>
                          <SelectItem value="collector">Collecteur</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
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
