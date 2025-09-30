import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">CV Generator</h1>
            <Button variant="outline">Logout</Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Your CVs</h2>
          <p className="text-gray-600">Create and manage your professional CVs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Create New CV Card */}
          <Card className="border-dashed border-2 border-gray-300 hover:border-primary transition-colors">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <span className="text-primary text-2xl">+</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Create New CV</h3>
              <p className="text-gray-600 text-center mb-4">
                Start building your professional CV from scratch
              </p>
              <Link href="/editor">
                <Button>Get Started</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Example existing CV */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">Software Developer CV</CardTitle>
                  <CardDescription>Last updated 2 days ago</CardDescription>
                </div>
                <Badge variant="secondary">Draft</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-4">
                <Button size="sm" asChild>
                  <Link href="/editor">Edit</Link>
                </Button>
                <Button size="sm" variant="outline">
                  Preview
                </Button>
                <Button size="sm" variant="outline">
                  Share
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Link href="/editor">
            <Button size="lg">Create Your First CV</Button>
          </Link>
        </div>
      </main>
    </div>
  )
}