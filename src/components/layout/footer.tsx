import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">CV Generator</h3>
            <p className="text-gray-600 text-sm">
              Build professional, ATS-compliant CVs in minutes with AI-powered assistance.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-900 mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/auth/signup" className="hover:text-gray-900">Get Started</Link></li>
              <li><Link href="/dashboard" className="hover:text-gray-900">Dashboard</Link></li>
              <li><Link href="/editor" className="hover:text-gray-900">CV Editor</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-900 mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="mailto:support@cvgenerator.com" className="hover:text-gray-900">Contact</a></li>
              <li><a href="/help" className="hover:text-gray-900">Help Center</a></li>
              <li><a href="/privacy" className="hover:text-gray-900">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t pt-8 mt-8">
          <p className="text-center text-sm text-gray-600">
            © 2025 CV Generator. Built for fresh graduates entering the job market.
          </p>
        </div>
      </div>
    </footer>
  )
}