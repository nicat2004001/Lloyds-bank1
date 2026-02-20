import { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../libs/auth'
import { getProfile } from '../libs/storage'
import LloydsLogo from './LloydsLogo'
import { Home, CreditCard, Activity, Settings, LogOut, Shield } from 'lucide-react'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const { logout, user, isAdmin } = useAuth()
  const { data: profile } = useQuery({ queryKey: ['profile'], queryFn: getProfile })
  const displayName = profile?.name || user?.name || 'User'

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    ...(isAdmin ? [{ path: '/admin', icon: Shield, label: 'Admin' }] : []),
    { path: '/cards', icon: CreditCard, label: 'Cards' },
    { path: '/transactions', icon: Activity, label: 'Transactions' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 safe-area-top">
      <header className="bg-lloyds-green text-white shadow-md pt-safe">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <LloydsLogo size={40} variant="white" />
              <span className="text-xl font-semibold">Lloyds Bank</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm">{displayName}</span>
              <button
                onClick={logout}
                className="p-2 hover:bg-lloyds-green-light rounded-full transition-colors"
                aria-label="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg safe-area-bottom">
        <div className="max-w-7xl mx-auto px-4 pb-safe">
          <div className="flex justify-around">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex flex-col items-center gap-1 py-3 px-6 transition-colors active:opacity-70 ${
                    isActive ? 'text-lloyds-green' : 'text-gray-500'
                  }`}
                >
                  <Icon size={24} />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </nav>
    </div>
  )
}
