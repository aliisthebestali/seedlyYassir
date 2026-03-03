import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <div className="text-4xl mb-2">✓</div>
              <CardTitle className="text-2xl text-green-700">
                Verify Your Email!
              </CardTitle>
              <CardDescription className="text-green-600">
                Almost there. Check your inbox to confirm
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-700 font-semibold mb-2">What&apos;s next?</p>
                <ol className="text-sm text-gray-600 space-y-2 list-decimal list-inside">
                  <li>Check your email for a confirmation link</li>
                  <li>Click the link in the email</li>
                  <li>You&apos;ll be redirected to Seedly</li>
                  <li>Start your entrepreneurial journey!</li>
                </ol>
              </div>
              
              <div className="bg-white rounded-lg p-3 border border-green-200">
                <p className="text-xs text-gray-600">
                  💡 Tip: Check your spam folder if you don&apos;t see the email
                </p>
              </div>

              <div className="flex gap-2 pt-4">
                <Button asChild variant="outline" className="flex-1">
                  <Link href="/auth/login">Back to Login</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
