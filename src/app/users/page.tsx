// app/users/page.tsx
import { Suspense } from 'react'
import UsersListSkeleton, { UsersList } from './user-list'

export default function UsersPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Users Management
        </h1>
        <p className="text-gray-600">
          Manage and view all registered users
        </p>
      </div>
      
      <Suspense fallback={<UsersListSkeleton />}>
        <UsersList />
      </Suspense>
    </div>
  )
}
