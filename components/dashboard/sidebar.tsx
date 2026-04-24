'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { User } from '@supabase/supabase-js'
import type { Profile } from '@/lib/types'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Leaf,
  LayoutDashboard,
  MapPin,
  FileText,
  CreditCard,
  Bell,
  Settings,
  Users,
  BarChart3,
  Calendar,
  Menu,
  X,
  ChevronRight
} from 'lucide-react'

interface SidebarProps {
  user: User
  profile: Profile | null
}

const citizenNav = [
  { name: 'Tableau de bord', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Nouveau signalement', href: '/dashboard/report', icon: MapPin },
  { name: 'Mes signalements', href: '/dashboard/my-reports', icon: FileText },
  { name: 'Abonnement', href: '/dashboard/subscription', icon: CreditCard },
  { name: 'Notifications', href: '/dashboard/notifications', icon: Bell },
]

const adminNav = [
  { name: 'Tableau de bord', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Carte des signalements', href: '/dashboard/map', icon: MapPin },
  { name: 'Tous les signalements', href: '/dashboard/reports', icon: FileText },
  { name: 'Utilisateurs', href: '/dashboard/users', icon: Users },
  { name: 'Statistiques', href: '/dashboard/stats', icon: BarChart3 },
  { name: 'Planning collecte', href: '/dashboard/schedule', icon: Calendar },
  { name: 'Parametres', href: '/dashboard/settings', icon: Settings },
]

const collectorNav = [
  { name: 'Tableau de bord', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Mes collectes', href: '/dashboard/collections', icon: MapPin },
  { name: 'Planning', href: '/dashboard/schedule', icon: Calendar },
  { name: 'Notifications', href: '/dashboard/notifications', icon: Bell },
]

export function DashboardSidebar({ user, profile }: SidebarProps) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const role = profile?.role || 'citizen'
  const navItems = role === 'admin' ? adminNav : role === 'collector' ? collectorNav : citizenNav

  const NavContent = () => (
    <>
      <div className="flex items-center gap-3 px-4 py-5 border-b border-sidebar-border">
        <div className="w-10 h-10 rounded-xl bg-sidebar-primary flex items-center justify-center">
          <Leaf className="w-6 h-6 text-sidebar-primary-foreground" />
        </div>
        <div>
          <span className="text-lg font-bold text-sidebar-foreground">Eko-Bukavu</span>
          <p className="text-xs text-sidebar-foreground/60 capitalize">{role}</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
              {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sidebar-accent flex items-center justify-center">
            <span className="text-sm font-medium text-sidebar-accent-foreground">
              {profile?.full_name?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">
              {profile?.full_name || 'Utilisateur'}
            </p>
            <p className="text-xs text-sidebar-foreground/60 truncate">
              {user.email}
            </p>
          </div>
        </div>
      </div>
    </>
  )

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-3 left-3 z-50 lg:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </Button>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-64 bg-sidebar flex flex-col transform transition-transform duration-200 lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <NavContent />
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:flex-col bg-sidebar border-r border-sidebar-border">
        <NavContent />
      </aside>
    </>
  )
}
