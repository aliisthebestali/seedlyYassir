import { redirect } from 'next/navigation'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // TODO: Check if user is admin
  // const { user } = await getUser()
  // if (!user?.is_admin) {
  //   redirect('/dashboard')
  // }

  return <>{children}</>
}
