'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, CheckCircle2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { useXP } from '@/hooks/useXP'

export function ModuleClient({ module, moduleId }: { module: any; moduleId: number }) {
  const { addXP } = useXP()
  const [submittedAssignment, setSubmittedAssignment] = useState(false)
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (fieldId: string, value: string) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Check if all required fields are filled
    const allFieldsFilled = module.assignment.fields.every((field: any) => 
      formData[field.id]?.trim() !== ''
    )

    if (!allFieldsFilled) {
      alert('Please fill in all fields to complete this module.')
      return
    }

    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    
    setSubmittedAssignment(true)
    addXP(100, 'assignment')
    
    // Show success message
    setTimeout(() => {
      setIsSubmitting(false)
    }, 500)
  }

  if (submittedAssignment) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6">
        <div className="max-w-4xl mx-auto">
          <Link href="/journey" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 mb-6">
            <ChevronLeft className="w-5 h-5" />
            Back to Journey
          </Link>

          <Card className="bg-green-50 border-green-200 animate-fade-in">
            <CardContent className="pt-8">
              <div className="text-center space-y-4">
                <div className="text-6xl animate-bounce-soft">🎉</div>
                <h2 className="text-3xl font-bold text-green-700 animate-fade-in" style={{ animationDelay: '0.2s' }}>Module Complete!</h2>
                <p className="text-green-600 text-lg animate-fade-in" style={{ animationDelay: '0.4s' }}>You earned 100 XP!</p>
                <p className="text-gray-600 animate-fade-in" style={{ animationDelay: '0.6s' }}>Your assignment has been saved. Continue to the next module to keep building your startup.</p>
                
                <div className="flex gap-3 justify-center pt-4">
                  <Button asChild className="bg-orange-500 hover:bg-orange-600">
                    <Link href="/journey">Back to Journey</Link>
                  </Button>
                  {moduleId < 6 && (
                    <Button asChild variant="outline">
                      <Link href={`/journey/module/${moduleId + 1}`}>Next Module</Link>
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <Link href="/journey" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700">
          <ChevronLeft className="w-5 h-5" />
          Back to Journey
        </Link>

        <div className="space-y-2 animate-fade-in">
          <div className="flex items-center gap-3">
            <span className="text-4xl animate-bounce-soft">{module.emoji}</span>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Module {moduleId}: {module.title}</h1>
              <p className="text-lg text-orange-600 font-semibold">{module.duration}</p>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-6">
          {module.sections.map((section: any, idx: number) => (
            <Card key={idx} className="border-orange-200 animate-fade-in hover:shadow-lg transition-shadow" style={{ animationDelay: `${idx * 100}ms` }}>
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900 flex items-center gap-2">
                  <span className="text-2xl">{idx === 0 ? '📚' : idx === 1 ? '💡' : idx === 2 ? '🎯' : idx === 3 ? '⚡' : '✨'}</span>
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {section.content && (
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">{section.content}</p>
                )}
                {section.bullets && (
                  <ul className="space-y-2">
                    {section.bullets.map((bullet: string, i: number) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-orange-500 font-bold mt-1">•</span>
                        <span className="text-gray-700">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Checklist */}
        <Card className="bg-amber-50 border-amber-200 animate-fade-in">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <span className="text-2xl">✅</span>
              Key Concepts Checklist
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {module.checklist.map((item: string, idx: number) => (
                <li key={idx} className="flex items-center gap-3 animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 animate-pulse-glow" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Assignment Form */}
        <Card className="border-orange-300 bg-white animate-fade-in">
          <CardHeader>
            <CardTitle className="text-2xl text-gray-900">📋 Module Assignment</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {module.assignment.fields.map((field: any, idx: number) => (
                <div key={field.id} className="space-y-2 animate-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
                  <Label htmlFor={field.id} className="text-base font-semibold text-gray-900">
                    {field.label}
                  </Label>
                  {field.type === 'textarea' ? (
                    <Textarea
                      id={field.id}
                      placeholder={field.placeholder}
                      value={formData[field.id] || ''}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      className="min-h-24 border-orange-200 focus:border-orange-400"
                    />
                  ) : (
                    <Input
                      id={field.id}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={formData[field.id] || ''}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      className="border-orange-200 focus:border-orange-400"
                    />
                  )}
                </div>
              ))}

              {module.assignment.bonus && (
                <div className="pt-4 border-t-2 border-orange-100">
                  <a
                    href={module.assignment.bonus.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block"
                  >
                    <Button variant="outline" className="border-orange-300 text-orange-600 hover:bg-orange-50">
                      👉 {module.assignment.bonus.label}
                    </Button>
                  </a>
                </div>
              )}

              <div className="pt-4 space-y-3">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg py-6"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit & Complete Module'}
                </Button>
                <p className="text-center text-sm text-gray-500">
                  ✓ All fields required • 100 XP when complete
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
