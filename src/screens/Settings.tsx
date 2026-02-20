import { useAuth } from '../libs/auth'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getProfile } from '../libs/storage'
import { isSupabaseEnabled } from '../libs/supabase'
import { User, Bell, Shield, HelpCircle, CreditCard, Activity, Cloud, CloudOff } from 'lucide-react'

export default function Settings() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { data: profile } = useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
  })

  const settingsItems = [
    {
      icon: User,
      title: 'Profile',
      description: 'Manage your personal information',
      onClick: () => navigate('/profile'),
    },
    {
      icon: Activity,
      title: 'Transactions',
      description: 'View and manage transactions',
      onClick: () => navigate('/transactions'),
    },
    {
      icon: CreditCard,
      title: 'Cards',
      description: 'Manage your cards',
      onClick: () => navigate('/cards'),
    },
    {
      icon: Bell,
      title: 'Notifications',
      description: 'Notification settings',
      onClick: () => alert('Notification settings coming soon'),
    },
    {
      icon: Shield,
      title: 'Security',
      description: 'Security settings',
      onClick: () => alert('Security settings coming soon'),
    },
    {
      icon: HelpCircle,
      title: 'Help & Support',
      description: 'Get help',
      onClick: () => alert('Help & Support coming soon'),
    },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      <div className="bg-white rounded-xl p-6 shadow-md">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-lloyds-green rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xl">
              {(profile?.name || user?.name || 'U').charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <p className="text-lg font-semibold text-gray-900">{profile?.name || user?.name || 'User'}</p>
            <p className="text-sm text-gray-500">{profile?.email || user?.email || ''}</p>
          </div>
        </div>
        {/* Database / cloud sync status */}
        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
          {isSupabaseEnabled() ? (
            <>
              <Cloud className="text-green-600" size={20} />
              <div>
                <p className="font-medium text-gray-900">Cloud sync</p>
                <p className="text-sm text-gray-500">Balance and transactions sync across devices</p>
              </div>
            </>
          ) : (
            <>
              <CloudOff className="text-gray-400" size={20} />
              <div>
                <p className="font-medium text-gray-900">Local only</p>
                <p className="text-sm text-gray-500">Data is stored on this device only</p>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {settingsItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.title}
              onClick={item.onClick}
              className="w-full bg-white rounded-xl p-4 shadow-md flex items-center gap-4 hover:shadow-lg transition-shadow text-left"
            >
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <Icon className="text-gray-600" size={24} />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{item.title}</p>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
