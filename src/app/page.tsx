import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Build Your Perfect CV
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Create professional, ATS-compliant CVs in minutes with AI-powered text enhancement.
            Perfect for fresh graduates entering the job market.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="px-8">
                Get Started Free
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button size="lg" variant="outline" className="px-8">
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                Quick Setup
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                60-second onboarding wizard gets you started with a professional CV template
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🤖</span>
                AI Enhancement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Improve, shorten, formalize, and quantify your content with AI assistance
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📄</span>
                ATS-Compliant
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Export professional PDFs that pass through Applicant Tracking Systems
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-gray-600 mb-4">Ready to create your professional CV?</p>
          <Link href="/auth/signup">
            <Button size="lg">Start Building Now</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
  );
}
