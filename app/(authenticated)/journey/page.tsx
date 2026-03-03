'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useXP } from '@/hooks/useXP'

const MODULES = [
  {
    number: 1,
    name: 'Explore Sectors',
    emoji: '🌍',
    description: 'Help participants choose a sector worth exploring BEFORE choosing solutions.',
    duration: '15-20 mins',
  },
  {
    number: 2,
    name: 'Find a Real Problem',
    emoji: '🔎',
    description: 'Go from "interesting problem" to "real painful problem" with clear root cause.',
    duration: '20-25 mins',
  },
  {
    number: 3,
    name: 'Map Competitors & Advantage',
    emoji: '🗺️',
    description: 'Know the market BEFORE designing the solution. Identify your competitive edge.',
    duration: '20-25 mins',
  },
  {
    number: 4,
    name: 'Clarify Your Solution',
    emoji: '💡',
    description: 'Define a focused solution AFTER problem + competitors analysis.',
    duration: '15-20 mins',
  },
  {
    number: 5,
    name: 'Build the Right Team',
    emoji: '👥',
    description: 'Define roles + recruit intentionally. Know who you need to succeed.',
    duration: '20-25 mins',
  },
  {
    number: 6,
    name: 'Pitch With Confidence',
    emoji: '🎤',
    description: 'Turn the structured idea into a clear, compelling pitch.',
    duration: '25-30 mins',
  },
]

export default function JourneyPage() {
  const { gameState, isLoaded } = useXP()
  const unlockedPhases = isLoaded ? gameState.level : 1

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Your Entrepreneurial Journey</h1>
          <p className="text-lg text-gray-600">
            Progress through 6 phases to become a Founder. Currently at Level {gameState.level}.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-6">
          {MODULES.map((module, index) => {
            const isUnlocked = module.number <= unlockedPhases
            const isCompleted = module.number < unlockedPhases
            const isCurrent = module.number === unlockedPhases

            return (
              <div key={module.number} className="relative">
                {/* Connector Line */}
                {index < MODULES.length - 1 && (
                  <div
                    className={`absolute left-6 top-20 w-1 h-12 ${
                      isUnlocked ? 'bg-orange-300' : 'bg-gray-300'
                    }`}
                  />
                )}

                <Link href={isUnlocked ? `/journey/module/${module.number}` : '#'}>
                  <Card
                    className={`transition-all duration-300 ${
                      isUnlocked
                        ? 'border-orange-300 hover:shadow-lg cursor-pointer bg-white'
                        : 'border-gray-200 bg-gray-50 opacity-60'
                    } ${isCurrent ? 'ring-2 ring-orange-500' : ''}`}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          {/* Module Number Circle */}
                          <div
                            className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl flex-shrink-0 ${
                              isCompleted
                                ? 'bg-green-100'
                                : isCurrent
                                  ? 'bg-gradient-to-br from-orange-400 to-orange-500'
                                  : isUnlocked
                                    ? 'bg-orange-100'
                                    : 'bg-gray-200'
                            }`}
                          >
                            {isCompleted ? '✓' : module.emoji}
                          </div>

                          {/* Module Info */}
                          <div className="space-y-1 flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="text-2xl font-bold text-gray-900">
                                Module {module.number}: {module.name}
                              </h3>
                              {isCurrent && (
                                <span className="px-2 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                                  Current
                                </span>
                              )}
                              {isCompleted && (
                                <span className="px-2 py-1 bg-green-500 text-white text-xs font-bold rounded-full">
                                  Completed
                                </span>
                              )}
                            </div>
                            <p className="text-gray-600 max-w-2xl">{module.description}</p>
                            <p className="text-sm text-orange-600 font-semibold">{module.duration}</p>
                          </div>
                        </div>

                        {/* Lock Icon */}
                        {!isUnlocked && (
                          <div className="text-3xl">🔒</div>
                        )}
                      </div>
                    </CardHeader>

                    {isUnlocked && (
                      <CardContent className="space-y-4">
                        <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                          <div className="flex items-center gap-2">
                            <div className="text-2xl">📋</div>
                            <div>
                              <div className="font-bold text-orange-700">Interactive Module</div>
                              <div className="text-sm text-orange-600">Complete the assignment to unlock next module</div>
                            </div>
                          </div>
                        </div>

                        <div className="pt-2">
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-600">Your Progress</span>
                            <span className="font-bold text-orange-600">
                              {isCurrent ? '0%' : '100%'}
                            </span>
                          </div>
                          <div className="w-full bg-orange-100 rounded-full h-2 overflow-hidden">
                            <div
                              className="bg-gradient-to-r from-orange-400 to-orange-500 h-2 transition-all duration-500"
                              style={{ width: isCurrent ? '0%' : '100%' }}
                            />
                          </div>
                        </div>

                        <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                          {isCurrent ? 'Start Module' : isCompleted ? 'Review Module' : 'Continue'}
                        </Button>
                      </CardContent>
                    )}
                  </Card>
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
