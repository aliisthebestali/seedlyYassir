import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function HomePage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
        <img 
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Group%203-EtnZotzG6dacpxEB6GRfMew0cFmyZb.png"
          alt="Seedly Logo"
          className="h-12"
        />
        <div className="flex gap-4">
          <Link href="/auth/login">
            <Button variant="outline">Sign In</Button>
          </Link>
          <Link href="/auth/sign-up">
            <Button className="bg-orange-500 hover:bg-orange-600">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                  AI Can Build Anything.
                </span>
              </h1>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                The Real Question Is: <span className="text-orange-500">What's Worth Building?</span>
              </h2>
            </div>

            <p className="text-xl text-gray-600 max-w-xl leading-relaxed">
              Learn to validate problems, build solutions that matter, and launch ventures that create real impact. Seedly guides you through 6 modules from idea to pitch-ready startup.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <Link href="/auth/sign-up">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold">
                  Start Learning Free →
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-orange-300">
                See How It Works
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-12 border-t border-gray-200">
              <div>
                <div className="text-3xl font-bold text-orange-500">6</div>
                <p className="text-sm text-gray-600">Modules</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-500">2-3hrs</div>
                <p className="text-sm text-gray-600">Per Module</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-500">100%</div>
                <p className="text-sm text-gray-600">Free</p>
              </div>
            </div>
          </div>

          {/* Right: Illustration */}
          <div className="relative h-full flex items-center justify-center animate-slide-in-right">
            <img 
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Grey%20Brown%20Minimal%20Pastel%20Paper%20Motivation%20Quotes%20Instagram%20Post-FxsoEFhFqvpRqdmcqfiVJ0zVApd9DU.png"
              alt="Seedly startup journey illustration"
              className="w-full h-full object-contain max-w-md animate-bounce-soft"
            />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12 text-gray-900">What You'll Learn</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-orange-200 hover:shadow-lg transition-all animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-3">Validate Problems</h3>
              <p className="text-gray-600">
                Go from interesting ideas to real painful problems worth solving
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-orange-200 hover:shadow-lg transition-all animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="text-5xl mb-4">🗺️</div>
              <h3 className="text-xl font-bold mb-3">Understand Competition</h3>
              <p className="text-gray-600">
                Know the market before designing your solution
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-orange-200 hover:shadow-lg transition-all animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="text-5xl mb-4">💡</div>
              <h3 className="text-xl font-bold mb-3">Build Your MVP</h3>
              <p className="text-gray-600">
                Create a focused solution that proves demand in 7 days
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Modules Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-orange-50 via-white to-amber-50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12 text-gray-900">Your 6-Module Journey</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { num: 1, title: 'Choose Your Sector', icon: '🌍', duration: '15-20 mins' },
              { num: 2, title: 'Find a Real Problem', icon: '🔎', duration: '20-25 mins' },
              { num: 3, title: 'Map Competitors', icon: '🗺️', duration: '20-25 mins' },
              { num: 4, title: 'Clarify Solution', icon: '💡', duration: '15-20 mins' },
              { num: 5, title: 'Build Your Team', icon: '👥', duration: '20-25 mins' },
              { num: 6, title: 'Perfect Your Pitch', icon: '🎤', duration: '25-30 mins' },
            ].map((module, idx) => (
              <div
                key={module.num}
                className="p-6 bg-white rounded-xl border-2 border-orange-200 hover:border-orange-500 hover:shadow-lg transition-all animate-fade-in"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="text-4xl mb-3">{module.icon}</div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Module {module.num}: {module.title}</h4>
                <p className="text-sm text-orange-600 font-semibold">{module.duration}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gamification Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-12 text-white text-center space-y-6 animate-fade-in">
          <h3 className="text-4xl font-bold">Earn XP & Unlock Levels</h3>
          <p className="text-lg text-orange-100 max-w-2xl mx-auto">
            Complete modules and earn 100 XP each. Level up from Explorer to Founder and unlock exclusive badges
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-3xl font-bold">6</div>
              <p className="text-sm">Levels</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-3xl font-bold">600</div>
              <p className="text-sm">XP Total</p>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-3xl font-bold">∞</div>
              <p className="text-sm">Growth</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-bold">Ready to become a founder?</h2>
          <p className="text-orange-100 text-lg">Join our growing community of student entrepreneurs</p>
          <Link href="/auth/sign-up">
            <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-50">
              Get Started Free →
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
