'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { LogOut, BarChart3, Rocket, BookOpen, Lightbulb, Users, Settings } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { useXP, LEVEL_NAMES } from '@/hooks/useXP'

const navLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: BarChart3 },
  { href: '/journey', label: 'Journey', icon: Rocket },
  { href: '/project', label: 'My Project', icon: BookOpen },
  { href: '/opportunities', label: 'Opportunities', icon: Lightbulb },
  { href: '/resources', label: 'Resources', icon: Users },
]

const adminLink = { href: '/admin', label: 'Admin', icon: BarChart3 }

export function NavigationSidebar({ isAdmin = false }: { isAdmin?: boolean }) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()
  const { gameState, isLoaded } = useXP()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/auth/login')
    router.refresh()
  }

  const levelName = isLoaded ? LEVEL_NAMES[gameState.level as keyof typeof LEVEL_NAMES] : 'Explorer'

  return (
    <aside className="w-64 bg-gradient-to-b from-orange-50 to-white border-r border-orange-100 flex flex-col h-screen">
      {/* Logo Section */}
      <div className="p-4 border-b border-orange-100">
        <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Group%203-EtnZotzG6dacpxEB6GRfMew0cFmyZb.png"
            alt="Seedly Logo"
            width={140}
            height={50}
            priority
          />
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navLinks.map(({ href, label, icon: Icon }) => {
          const isActive = pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
                isActive
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'text-gray-700 hover:bg-orange-100'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{label}</span>
            </Link>
          )
        })}

        {/* Admin Link - only visible to admin users */}
        {isAdmin && (
          <Link
            href={adminLink.href}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
              pathname.startsWith(adminLink.href)
                ? 'bg-orange-500 text-white shadow-md'
                : 'text-gray-700 hover:bg-orange-100'
            }`}
          >
            <adminLink.icon className="w-5 h-5" />
            <span className="font-medium">{adminLink.label}</span>
          </Link>
        )}
      </nav>

      {/* XP & Level Section */}
      {isLoaded && (
        <div className="p-4 bg-orange-50 border-t border-orange-100">
          <div className="text-sm font-semibold text-gray-700 mb-2">Level {gameState.level}</div>
          <div className="text-xs text-orange-600 font-bold mb-2">{levelName}</div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600">Total XP</span>
              <span className="font-bold text-orange-600">{gameState.totalXP}</span>
            </div>
            <div className="w-full bg-orange-200 rounded-full h-2">
              <div
                className="bg-orange-500 h-2 rounded-full transition-all duration-500"
                style={{ width: '60%' }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Profile & Logout */}
      <div className="p-4 border-t border-orange-100 space-y-2">
        <Link
          href="/profile"
          className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
            pathname === '/profile'
              ? 'bg-orange-500 text-white'
              : 'text-gray-700 hover:bg-orange-100'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span className="font-medium">Profile</span>
        </Link>
        <Button
          onClick={handleLogout}
          variant="ghost"
          className="w-full justify-start gap-3 text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </Button>
      </div>
    </aside>
  )
}
