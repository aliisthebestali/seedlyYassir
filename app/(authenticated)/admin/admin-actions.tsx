'use client'

import { Button } from '@/components/ui/button'

export function AdminActions({ label }: { label: string }) {
  return (
    <Button className="w-full bg-orange-500 hover:bg-orange-600">
      {label}
    </Button>
  )
}
