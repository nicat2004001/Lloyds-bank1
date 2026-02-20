import { useQuery } from '@tanstack/react-query'
import { getProfile } from '../libs/storage'

export default function Profile() {
  const { data: profile } = useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
  })

  if (!profile) return null

  return (
    <div className="space-y-6 pb-24">
      <h1 className="text-2xl font-bold text-gray-900">Profile</h1>

      <div className="bg-white rounded-xl p-6 shadow-md">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-lloyds-green rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-2xl">
              {profile.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <p className="text-xl font-semibold text-gray-900">{profile.name}</p>
            <p className="text-sm text-gray-500">{profile.email}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-xs font-medium text-gray-500 mb-1">Name</p>
            <p className="text-gray-900">{profile.name}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 mb-1">Email</p>
            <p className="text-gray-900">{profile.email}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 mb-1">Phone</p>
            <p className="text-gray-900">{profile.phone || '—'}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 mb-1">Address</p>
            <p className="text-gray-900">{profile.address || '—'}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
