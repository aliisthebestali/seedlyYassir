'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, CheckCircle2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useXP, XP_REWARDS } from '@/hooks/useXP'

const PHASE_DATA = {
  1: {
    name: 'Explorer',
    emoji: '🔍',
    description: 'Discover entrepreneurship fundamentals',
    capsules: [
      {
        id: 'cap_1_1',
        title: 'What is Entrepreneurship?',
        duration: 8,
        xp: 50,
      },
      {
        id: 'cap_1_2',
        title: 'Understanding the Startup Ecosystem',
        duration: 12,
        xp: 50,
      },
      {
        id: 'cap_1_3',
        title: 'Key Skills for Entrepreneurs',
        duration: 10,
        xp: 50,
      },
      {
        id: 'cap_1_4',
        title: 'Your First Steps as a Founder',
        duration: 9,
        xp: 50,
      },
    ],
  },
  2: {
    name: 'Inventor',
    emoji: '💡',
    description: 'Ideate and validate your concept',
    capsules: [
      {
        id: 'cap_2_1',
        title: 'Brainstorming and Ideation',
        duration: 10,
        xp: 50,
      },
      {
        id: 'cap_2_2',
        title: 'Customer Discovery & Research',
        duration: 15,
        xp: 50,
      },
      {
        id: 'cap_2_3',
        title: 'Validating Your Problem',
        duration: 12,
        xp: 50,
      },
      {
        id: 'cap_2_4',
        title: 'Creating Your First Pitch',
        duration: 11,
        xp: 50,
      },
      {
        id: 'cap_2_5',
        title: 'Business Model Canvas',
        duration: 13,
        xp: 50,
      },
    ],
  },
  3: {
    name: 'Builder',
    emoji: '🔨',
    description: 'Build your MVP',
    capsules: [
      {
        id: 'cap_3_1',
        title: 'MVP Definition & Planning',
        duration: 12,
        xp: 50,
      },
      {
        id: 'cap_3_2',
        title: 'Building Your First Product',
        duration: 20,
        xp: 50,
      },
      {
        id: 'cap_3_3',
        title: 'User Testing & Feedback',
        duration: 14,
        xp: 50,
      },
      {
        id: 'cap_3_4',
        title: 'Iterating on Your MVP',
        duration: 11,
        xp: 50,
      },
      {
        id: 'cap_3_5',
        title: 'Launching Your Beta',
        duration: 9,
        xp: 50,
      },
    ],
  },
  4: {
    name: 'Tester',
    emoji: '🧪',
    description: 'Test with real users',
    capsules: [
      {
        id: 'cap_4_1',
        title: 'Setting Up Analytics',
        duration: 10,
        xp: 50,
      },
      {
        id: 'cap_4_2',
        title: 'Running User Tests',
        duration: 12,
        xp: 50,
      },
      {
        id: 'cap_4_3',
        title: 'Measuring Success',
        duration: 11,
        xp: 50,
      },
      {
        id: 'cap_4_4',
        title: 'Scaling Your Product',
        duration: 13,
        xp: 50,
      },
    ],
  },
  5: {
    name: 'Pitcher',
    emoji: '🎤',
    description: 'Perfect your pitch',
    capsules: [
      {
        id: 'cap_5_1',
        title: 'Pitch Deck Essentials',
        duration: 11,
        xp: 50,
      },
      {
        id: 'cap_5_2',
        title: 'Storytelling for Founders',
        duration: 12,
        xp: 50,
      },
      {
        id: 'cap_5_3',
        title: 'Presenting with Confidence',
        duration: 10,
        xp: 50,
      },
      {
        id: 'cap_5_4',
        title: 'Handling Investor Questions',
        duration: 9,
        xp: 50,
      },
    ],
  },
  6: {
    name: 'Founder',
    emoji: '🚀',
    description: 'Launch your venture',
    capsules: [
      {
        id: 'cap_6_1',
        title: 'Go-to-Market Strategy',
        duration: 12,
        xp: 50,
      },
      {
        id: 'cap_6_2',
        title: 'Building Your Team',
        duration: 11,
        xp: 50,
      },
      {
        id: 'cap_6_3',
        title: 'Legal & Compliance',
        duration: 10,
        xp: 50,
      },
    ],
  },
}

export default function PhaseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const { gameState, markCapsuleComplete, addXP } = useXP()

  const phaseId = parseInt((params as any).id) || 1
  const phase = PHASE_DATA[phaseId as keyof typeof PHASE_DATA] || PHASE_DATA[1]
  const completedCount = gameState.capsuleCompleted.filter((id) =>
    phase.capsules.some((c) => c.id === id)
  ).length

  const handleCapsuleComplete = (capsuleId: string) => {
    if (!gameState.capsuleCompleted.includes(capsuleId)) {
      markCapsuleComplete(capsuleId)
      addXP(XP_REWARDS.capsule, 'capsule')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Link href="/journey" className="flex items-center gap-2 text-orange-600 hover:text-orange-700">
            <ChevronLeft className="w-5 h-5" />
            Back to Journey
          </Link>
        </div>

        {/* Phase Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="text-6xl">{phase.emoji}</div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">
                Phase {phaseId}: {phase.name}
              </h1>
              <p className="text-lg text-gray-600">{phase.description}</p>
            </div>
          </div>

          {/* Progress */}
          <Card className="bg-gradient-to-r from-orange-50 to-white border-orange-200">
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-700">Phase Progress</span>
                  <span className="text-lg font-bold text-orange-600">
                    {completedCount} / {phase.capsules.length} Complete
                  </span>
                </div>
                <div className="w-full bg-orange-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-orange-400 to-orange-500 h-3 transition-all duration-500"
                    style={{ width: `${(completedCount / phase.capsules.length) * 100}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Capsules Grid */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">Learning Capsules</h2>
          <div className="grid gap-4">
            {phase.capsules.map((capsule) => {
              const isCompleted = gameState.capsuleCompleted.includes(capsule.id)
              return (
                <Card
                  key={capsule.id}
                  className={`transition-all cursor-pointer ${
                    isCompleted
                      ? 'bg-green-50 border-green-300'
                      : selectedId === capsule.id
                        ? 'border-orange-500 ring-2 ring-orange-500'
                        : 'border-orange-200 hover:border-orange-400'
                  }`}
                  onClick={() => setSelectedId(capsule.id)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold text-gray-900">{capsule.title}</h3>
                          {isCompleted && (
                            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                          )}
                        </div>
                        <div className="flex gap-4 text-sm text-gray-600">
                          <span>⏱️ {capsule.duration} minutes</span>
                          <span>✨ +{capsule.xp} XP</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  {selectedId === capsule.id && (
                    <CardContent className="space-y-4 border-t border-orange-200 pt-4">
                      <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center">
                        <div className="text-center text-white">
                          <div className="text-4xl mb-2">🎥</div>
                          <p>Video content coming soon</p>
                        </div>
                      </div>

                      {!isCompleted && (
                        <Button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleCapsuleComplete(capsule.id)
                          }}
                          className="w-full bg-orange-500 hover:bg-orange-600"
                        >
                          Mark as Complete
                        </Button>
                      )}

                      {isCompleted && (
                        <div className="bg-green-50 border border-green-300 rounded-lg p-4 text-center">
                          <p className="text-green-700 font-semibold">✓ Capsule completed!</p>
                        </div>
                      )}
                    </CardContent>
                  )}
                </Card>
              )
            })}
          </div>
        </div>

        {/* Phase Completion */}
        {completedCount === phase.capsules.length && (
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-300">
            <CardContent className="pt-6 text-center space-y-4">
              <div className="text-5xl">🎉</div>
              <h3 className="text-2xl font-bold text-green-700">Phase Complete!</h3>
              <p className="text-green-600">Great job! You've completed Phase {phaseId}: {phase.name}</p>
              <Link href="/journey">
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  Continue to Next Phase
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
