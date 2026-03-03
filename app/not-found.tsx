import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 flex items-center justify-center p-6">
      <div className="text-center space-y-6">
        <div className="text-8xl font-bold text-orange-600">404</div>
        <h1 className="text-4xl font-bold text-gray-900">Page Not Found</h1>
        <p className="text-xl text-gray-600 max-w-md">
          Oops! We couldn't find the page you're looking for. Let's get you back on track.
        </p>
        <div className="flex gap-4 justify-center pt-6">
          <Link href="/dashboard">
            <Button className="bg-orange-500 hover:bg-orange-600">
              Go to Dashboard
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline">Go Home</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
