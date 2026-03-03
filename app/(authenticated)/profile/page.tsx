'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useXP, LEVEL_NAMES } from '@/hooks/useXP'

export default function ProfilePage() {
  const { gameState, isLoaded } = useXP()
  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('')

  const levelName = isLoaded ? LEVEL_NAMES[gameState.level as keyof typeof LEVEL_NAMES] : 'Explorer'

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Profile</h1>
          <p className="text-lg text-gray-600">Manage your account and preferences</p>
        </div>

        {/* Profile Info */}
        <Card>
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <Button className="w-full bg-orange-500 hover:bg-orange-600">
              Save Changes
            </Button>
          </CardContent>
        </Card>

        {/* Current Level */}
        {isLoaded && (
          <Card className="bg-gradient-to-br from-orange-50 to-white border-orange-200">
            <CardHeader>
              <CardTitle>Your Current Level</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center space-y-2">
                <div className="text-6xl font-bold text-orange-600">{gameState.level}</div>
                <div className="text-2xl font-bold text-gray-900">{levelName}</div>
                <div className="text-lg text-gray-600">Total XP: {gameState.totalXP}</div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-orange-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{gameState.capsuleCompleted.length}</div>
                  <div className="text-sm text-gray-600">Capsules</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-600">{gameState.assignmentCompleted.length}</div>
                  <div className="text-sm text-gray-600">Assignments</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Badges */}
        <Card>
          <CardHeader>
            <CardTitle>Badges Earned</CardTitle>
          </CardHeader>
          <CardContent>
            {gameState.badges.length > 0 ? (
              <div className="grid grid-cols-4 gap-4">
                {gameState.badges.map((badge) => (
                  <div key={badge} className="text-center">
                    <div className="text-3xl mb-1">⭐</div>
                    <div className="text-xs text-gray-600">{badge}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No badges earned yet. Keep learning!</p>
            )}
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card>
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Email Notifications</span>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Weekly Summary</span>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Opportunity Alerts</span>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
