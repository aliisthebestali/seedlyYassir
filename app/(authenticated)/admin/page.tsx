import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart3, Users, BookOpen, Trophy, TrendingUp } from 'lucide-react'
import { AdminActions } from './admin-actions'

const STATS = [
  { label: 'Total Users', value: '247', icon: Users, change: '+12%' },
  { label: 'Active Sessions', value: '89', icon: TrendingUp, change: '+8%' },
  { label: 'Capsules Completed', value: '1,234', icon: BookOpen, change: '+24%' },
  { label: 'Avg Level', value: '3.2', icon: Trophy, change: '+0.5' },
]

const RECENT_USERS = [
  { id: 1, name: 'Alex Johnson', email: 'alex@example.com', level: 2, status: 'Active' },
  { id: 2, name: 'Sarah Smith', email: 'sarah@example.com', level: 3, status: 'Active' },
  { id: 3, name: 'Mike Chen', email: 'mike@example.com', level: 1, status: 'Inactive' },
  { id: 4, name: 'Emma Davis', email: 'emma@example.com', level: 4, status: 'Active' },
]

export default async function AdminDashboard() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user || user.app_metadata?.role !== 'admin') {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-lg text-gray-600">Manage Seedly platform and users</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.label} className="hover:shadow-lg transition-all">
                <CardContent className="pt-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{stat.label}</span>
                      <Icon className="w-5 h-5 text-orange-500" />
                    </div>
                    <div className="flex items-end justify-between">
                      <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                      <span className="text-green-600 text-sm font-bold">{stat.change}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Users Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Recent Users</h2>
          </div>

          <Card>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-orange-200">
                      <th className="text-left py-3 px-4 font-bold text-gray-700">Name</th>
                      <th className="text-left py-3 px-4 font-bold text-gray-700">Email</th>
                      <th className="text-left py-3 px-4 font-bold text-gray-700">Level</th>
                      <th className="text-left py-3 px-4 font-bold text-gray-700">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RECENT_USERS.map((user) => (
                      <tr key={user.id} className="border-b border-gray-200 hover:bg-orange-50">
                        <td className="py-3 px-4">{user.name}</td>
                        <td className="py-3 px-4 text-gray-600">{user.email}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded font-bold text-sm">
                            Level {user.level}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-1 rounded text-sm font-bold ${
                              user.status === 'Active'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {user.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content Management */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Content Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Manage Phases</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-gray-600">Edit phase descriptions and settings</p>
                <AdminActions label="Manage Phases" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Manage Capsules</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-gray-600">Add, edit, or remove learning capsules</p>
                <AdminActions label="Manage Capsules" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Manage Opportunities</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-gray-600">Add competitions, mentorship, and funding</p>
                <AdminActions label="Manage Opportunities" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Manage Badges</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-gray-600">Create and award achievement badges</p>
                <AdminActions label="Manage Badges" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
