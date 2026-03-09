import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
              Now in early access
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Capture Property Leads{' '}
              <span className="text-blue-600">on Autopilot</span>
            </h1>
            
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Create beautiful inquiry forms in seconds. Get notified instantly. 
              Manage leads effortlessly. The simplest way for real estate agents 
              to never miss a buyer.
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link to="/signup">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-base px-8">
                  Get Early Access
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href="#solution">
                <Button variant="outline" size="lg" className="text-base px-8">
                  See How It Works
                </Button>
              </a>
            </div>
            
            <div className="mt-8 flex items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span>Free to start</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span>No credit card</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span>Setup in 2 min</span>
              </div>
            </div>
          </div>
          
          {/* Right Content - Form Preview */}
          <div className="relative lg:ml-auto">
            <div className="relative rounded-2xl bg-white p-6 shadow-2xl border border-gray-100">
              <div className="absolute -top-4 -right-4 bg-green-500 text-white text-sm font-medium px-4 py-2 rounded-full shadow-lg">
                New Lead!
              </div>
              
              <div className="space-y-4">
                <div className="text-center pb-4 border-b">
                  <h3 className="text-lg font-semibold text-gray-900">Property Inquiry</h3>
                  <p className="text-sm text-gray-500">Downtown Listings</p>
                </div>
                
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Full Name *</label>
                    <div className="h-9 bg-gray-100 rounded border border-gray-200"></div>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Email *</label>
                    <div className="h-9 bg-gray-100 rounded border border-gray-200"></div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-gray-700">Property Interest</label>
                      <div className="h-9 bg-gray-100 rounded border border-gray-200"></div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-gray-700">Budget Range</label>
                      <div className="h-9 bg-gray-100 rounded border border-gray-200"></div>
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Message</label>
                    <div className="h-20 bg-gray-100 rounded border border-gray-200"></div>
                  </div>
                  
                  <button className="w-full h-10 bg-blue-600 text-white rounded-md font-medium text-sm">
                    Submit Inquiry
                  </button>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-blue-100 rounded-full blur-2xl opacity-60"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-purple-100 rounded-full blur-2xl opacity-60"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
