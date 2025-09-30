import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface SharePageProps {
  params: {
    slug: string
  }
}

export default function SharePage({ params }: SharePageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">CV Generator</h1>
            <Button variant="outline">
              Export PDF
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Shared CV</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-white border rounded-lg p-8 min-h-[800px]">
              <div className="text-center text-gray-500 py-20">
                <p>CV content will be rendered here</p>
                <p className="text-sm mt-2">Share ID: {params.slug}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}