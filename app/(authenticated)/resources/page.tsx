'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ExternalLink } from 'lucide-react'

const RESOURCES = [
  {
    id: 1,
    title: 'The Lean Startup: Build to Learn',
    author: 'YouTube',
    type: 'Course',
    category: 'Education',
    description: 'Comprehensive guide to lean startup methodology and building products iteratively',
    link: 'https://www.youtube.com/watch?v=nv0CTSWmDD0',
  },
  {
    id: 2,
    title: 'The Lean Startup',
    author: 'Eric Ries',
    type: 'Book',
    category: 'Methodology',
    description: 'Essential reading on building products iteratively',
  },
  {
    id: 3,
    title: 'Crunchbase',
    author: 'Platform',
    type: 'Tool',
    category: 'Research',
    description: 'Database of companies and funding information',
  },
  {
    id: 4,
    title: 'How to Start a Startup Course',
    author: 'Y Combinator',
    type: 'Course',
    category: 'Education',
    description: 'Free online course from YC partners',
  },
  {
    id: 5,
    title: 'Product Hunt',
    author: 'Platform',
    type: 'Community',
    category: 'Launching',
    description: 'Launch and get feedback on your product',
  },
  {
    id: 6,
    title: 'Founder\'s Institute',
    author: 'Organization',
    type: 'Mentorship',
    category: 'Support',
    description: 'Free entrepreneurship education program',
  },
  {
    id: 7,
    title: 'Zero to One',
    author: 'Peter Thiel',
    type: 'Book',
    category: 'Methodology',
    description: 'Notes on startups and how to build the future',
  },
]

const CATEGORIES = ['All', 'Book', 'Course', 'Tool', 'Community', 'Mentorship']

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Resources</h1>
          <p className="text-lg text-gray-600">Tools, books, and communities to help you succeed</p>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              variant={cat === 'All' ? 'default' : 'outline'}
              className={cat === 'All' ? 'bg-orange-500 hover:bg-orange-600' : ''}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESOURCES.map((resource) => (
            <Card key={resource.id} className="hover:shadow-lg transition-all flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded">
                    {resource.type}
                  </span>
                </div>
                <CardTitle className="text-lg">{resource.title}</CardTitle>
                <p className="text-sm text-gray-600">{resource.author}</p>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between space-y-4">
                <p className="text-gray-600 text-sm">{resource.description}</p>
                {resource.link ? (
                  <a
                    href={resource.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button
                      className="w-full border-orange-200 text-orange-600 hover:bg-orange-50 gap-2 bg-transparent hover:text-orange-700 border"
                    >
                      Access Resource
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </a>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full border-orange-200 text-orange-600 hover:bg-orange-50 gap-2"
                  >
                    Learn More
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
