'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const OPPORTUNITIES = [
  {
    id: 1,
    title: 'Startup Pitch Competition',
    category: 'Competition',
    deadline: '2024-06-30',
    prizePool: '$50,000',
    description: 'Compete with other student founders for funding and mentorship',
  },
  {
    id: 2,
    title: 'Founder Mentorship Program',
    category: 'Mentorship',
    deadline: '2024-05-15',
    prizePool: 'Networking',
    description: 'Connect with experienced entrepreneurs and get guidance',
  },
  {
    id: 3,
    title: 'Y Combinator Startup School',
    category: 'Education',
    deadline: 'Rolling',
    prizePool: 'Free',
    description: 'Learn from YC partners about building a successful startup',
  },
  {
    id: 4,
    title: 'Accelerator Program Application',
    category: 'Funding',
    deadline: '2024-07-31',
    prizePool: 'Investment',
    description: 'Apply to our partner accelerators for funding and support',
  },
]

export default function OpportunitiesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Opportunities</h1>
          <p className="text-lg text-gray-600">Discover competitions, mentorship, and funding opportunities</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OPPORTUNITIES.map((opp) => (
            <Card key={opp.id} className="hover:shadow-lg transition-all">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded">
                    {opp.category}
                  </span>
                  <span className="text-sm text-gray-600">{opp.prizePool}</span>
                </div>
                <CardTitle className="text-xl">{opp.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">{opp.description}</p>
                <div className="text-sm text-gray-600">
                  Deadline: <span className="font-bold">{opp.deadline}</span>
                </div>
                <Button className="w-full bg-orange-500 hover:bg-orange-600">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
