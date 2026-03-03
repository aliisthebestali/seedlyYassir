'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Circle, Plus } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

const INITIAL_MILESTONES = [
  { id: 1, title: 'Validate Problem', stage: 'Research', status: 'Pending', description: 'Interview 10 potential users' },
  { id: 2, title: 'Build MVP', stage: 'Development', status: 'Pending', description: 'Create basic prototype' },
  { id: 3, title: 'User Testing', stage: 'Testing', status: 'Pending', description: 'Get feedback from 5 users' },
  { id: 4, title: 'Refine Product', stage: 'Development', status: 'Pending', description: 'Incorporate user feedback' },
  { id: 5, title: 'Go-to-Market', stage: 'Launch', status: 'Pending', description: 'Plan launch strategy' },
]

export default function ProjectPage() {
  const [milestones, setMilestones] = useState(INITIAL_MILESTONES)
  const [isLoading, setIsLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    loadMilestones()
  }, [])

  const loadMilestones = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data, error } = await supabase
        .from('user_projects')
        .select('milestones')
        .eq('user_id', user.id)
        .single()

      if (error && error.code !== 'PGRST116') {
        console.error('Error loading milestones:', error)
        return
      }

      if (data?.milestones) {
        setMilestones(data.milestones)
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const saveMilestones = async (updatedMilestones: any[]) => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { error } = await supabase
        .from('user_projects')
        .upsert({
          user_id: user.id,
          milestones: updatedMilestones,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'user_id' })

      if (error) {
        console.error('Error saving milestones:', error)
      }
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const toggleMilestone = async (id: number) => {
    const updated = milestones.map(m => 
      m.id === id 
        ? { ...m, status: m.status === 'Complete' ? 'Pending' : 'Complete' }
        : m
    )
    setMilestones(updated)
    await saveMilestones(updated)
  }

  const completedCount = milestones.filter(m => m.status === 'Complete').length
  const progress = (completedCount / milestones.length) * 100

  const stages = ['Research', 'Development', 'Testing', 'Launch']

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6 flex items-center justify-center">
        <p className="text-lg text-gray-600">Loading your milestones...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">My Project</h1>
          <p className="text-lg text-gray-600">Track and manage your startup journey (Auto-saved)</p>
        </div>

        {/* Progress Overview */}
        <Card className="bg-gradient-to-r from-orange-50 to-white border-orange-200">
          <CardHeader>
            <CardTitle>Project Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-700 font-semibold">{completedCount} of {milestones.length} milestones complete</span>
              <span className="text-2xl font-bold text-orange-600">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-orange-100 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-orange-400 to-orange-500 h-3 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Milestones by Stage */}
        <div className="space-y-6">
          {stages.map(stage => {
            const stageMilestones = milestones.filter(m => m.stage === stage)
            return (
              <div key={stage} className="space-y-3">
                <h2 className="text-xl font-bold text-gray-900">{stage}</h2>
                <div className="space-y-2">
                  {stageMilestones.map(milestone => (
                    <Card
                      key={milestone.id}
                      className={`transition-all cursor-pointer ${
                        milestone.status === 'Complete'
                          ? 'bg-green-50 border-green-200'
                          : 'bg-white border-orange-200 hover:border-orange-400'
                      }`}
                      onClick={() => toggleMilestone(milestone.id)}
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <div className="mt-1 flex-shrink-0">
                            {milestone.status === 'Complete' ? (
                              <CheckCircle2 className="w-6 h-6 text-green-500" />
                            ) : (
                              <Circle className="w-6 h-6 text-gray-400" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className={`font-bold ${milestone.status === 'Complete' ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                                {milestone.title}
                              </h3>
                              <span
                                className={`px-2 py-1 rounded-full text-xs font-bold ${
                                  milestone.status === 'Complete'
                                    ? 'bg-green-100 text-green-700'
                                    : milestone.status === 'In Progress'
                                      ? 'bg-orange-100 text-orange-700'
                                      : 'bg-gray-100 text-gray-700'
                                }`}
                              >
                                {milestone.status}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600">{milestone.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Add Milestone */}
        <Button className="w-full bg-orange-500 hover:bg-orange-600 gap-2" size="lg">
          <Plus className="w-5 h-5" />
          Add New Milestone
        </Button>
      </div>
    </div>
  )
}
