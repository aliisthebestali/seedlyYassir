'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useXP, LEVEL_NAMES, XP_THRESHOLDS } from '@/hooks/useXP'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const PHASES = [
  { number: 1, name: 'Explorer', emoji: '🔍', color: 'from-orange-400 to-orange-500' },
  { number: 2, name: 'Inventor', emoji: '💡', color: 'from-orange-300 to-orange-400' },
  { number: 3, name: 'Builder', emoji: '🔨', color: 'from-yellow-300 to-orange-300' },
  { number: 4, name: 'Tester', emoji: '🧪', color: 'from-yellow-200 to-yellow-300' },
  { number: 5, name: 'Pitcher', emoji: '🎤', color: 'from-amber-200 to-yellow-200' },
  { number: 6, name: 'Founder', emoji: '🚀', color: 'from-amber-100 to-amber-200' },
]

export default function DashboardPage() {
  const { gameState, getLevelProgress, isLoaded } = useXP()
  const [userEmail, setUserEmail] = useState<string>('')
  const [currentPhase, setCurrentPhase] = useState(1)

  useEffect(() => {
    // Get user email from localStorage or from auth
    const storedEmail = localStorage.getItem('user_email')
    if (storedEmail) setUserEmail(storedEmail)
  }, [])

  const levelName = isLoaded ? LEVEL_NAMES[gameState.level as keyof typeof LEVEL_NAMES] : 'Explorer'
  const levelProgress = isLoaded ? getLevelProgress() : 0
  const unlockedPhases = gameState.level

  // Calculate next level threshold
  const thresholds = XP_THRESHOLDS as Record<number, number>
  const nextLevelThreshold = gameState.level < 6 ? thresholds[gameState.level + 1] : 0
  const xpToNextLevel = Math.max(0, nextLevelThreshold - gameState.totalXP)

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Welcome Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">
            Welcome back! 👋
          </h1>
          <p className="text-lg text-gray-600">
            {userEmail ? `Logged in as ${userEmail}` : 'Ready to continue your entrepreneurial journey?'}
          </p>
        </div>

        {/* XP & Level Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Level Card */}
          <Card className="bg-gradient-to-br from-orange-50 to-white border-orange-200">
            <CardHeader>
              <CardTitle className="text-orange-600">Your Level</CardTitle>
              <CardDescription>Keep learning to level up</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-5xl font-bold text-orange-600">{gameState.level}</div>
                  <div className="text-xl text-gray-600 font-semibold">{levelName}</div>
                </div>
                <div className="text-6xl">{PHASES[gameState.level - 1].emoji}</div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Progress to Level {gameState.level + 1}</span>
                  <span className="font-bold text-orange-600">{Math.round(levelProgress)}%</span>
                </div>
                <div className="w-full bg-orange-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-orange-400 to-orange-500 h-3 transition-all duration-500"
                    style={{ width: `${levelProgress}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* XP Stats Card */}
          <Card className="bg-gradient-to-br from-amber-50 to-white border-amber-200">
            <CardHeader>
              <CardTitle className="text-amber-600">Total Experience</CardTitle>
              <CardDescription>XP points earned</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-5xl font-bold text-amber-600">{gameState.totalXP}</div>
                  <div className="text-sm text-gray-600 mt-2">
                    {xpToNextLevel > 0 ? `${xpToNextLevel} XP to next level` : 'Maximum level reached!'}
                  </div>
                </div>
                <div className="text-6xl">✨</div>
              </div>
              <div className="pt-4 border-t border-amber-200">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-orange-50 rounded p-2">
                    <div className="font-bold text-orange-600">{gameState.capsuleCompleted.length}</div>
                    <div className="text-gray-600 text-xs">Capsules</div>
                  </div>
                  <div className="bg-amber-50 rounded p-2">
                    <div className="font-bold text-amber-600">{gameState.assignmentCompleted.length}</div>
                    <div className="text-gray-600 text-xs">Assignments</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Phase Roadmap */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Your Journey Roadmap</h2>
          <p className="text-gray-600">Progress through all 6 phases to become a Founder</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PHASES.map((phase) => {
              const isUnlocked = phase.number <= unlockedPhases
              const isCurrent = phase.number === currentPhase

              return (
                <Link
                  key={phase.number}
                  href={`/journey/phase/${phase.number}`}
                  className={`group transition-all duration-300 ${
                    isCurrent ? 'scale-105' : ''
                  }`}
                >
                  <Card
                    className={`h-full transition-all duration-300 ${
                      isUnlocked
                        ? 'border-orange-300 hover:shadow-lg cursor-pointer bg-white'
                        : 'border-gray-200 bg-gray-50 opacity-60'
                    } ${isCurrent ? 'ring-2 ring-orange-500' : ''}`}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
                            isUnlocked
                              ? `bg-gradient-to-br ${phase.color}`
                              : 'bg-gray-200'
                          }`}
                        >
                          {isUnlocked ? phase.emoji : '🔒'}
                        </div>
                        {isCurrent && (
                          <span className="px-2 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                            Current
                          </span>
                        )}
                      </div>
                      <CardTitle className={isUnlocked ? 'text-gray-900' : 'text-gray-500'}>
                        Phase {phase.number}: {phase.name}
                      </CardTitle>
                    </CardHeader>
                    {isUnlocked && (
                      <CardContent>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-bold text-orange-600">60%</span>
                          </div>
                          <div className="w-full bg-orange-100 rounded-full h-2">
                            <div className="bg-orange-500 h-2 rounded-full w-3/5" />
                          </div>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-3">Ready to continue?</h3>
          <p className="text-orange-100 mb-6 text-lg">
            Start Phase {currentPhase} to earn XP and unlock new levels
          </p>
          <Link href={`/journey/phase/${currentPhase}`}>
            <Button
              size="lg"
              className="bg-white text-orange-600 hover:bg-orange-50 font-bold"
            >
              Continue Journey →
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
