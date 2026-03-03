import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { NavigationSidebar } from '@/components/navigation-sidebar'

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const isAdmin = user.app_metadata?.role === 'admin'

  return (
    <div className="flex h-screen bg-background">
      <NavigationSidebar isAdmin={isAdmin} />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
