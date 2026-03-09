import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-900/50 px-4 py-2 text-blue-300 mb-6">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Limited early access spots available</span>
          </div>
          
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Ready to Never Miss a Lead Again?
          </h2>
          
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
            Join hundreds of real estate agents who are ready to transform how they 
            capture and manage property inquiries.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-base px-8">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="border-gray-600 text-white hover:bg-gray-800 text-base px-8">
                Log In
              </Button>
            </Link>
          </div>
          
          <p className="mt-6 text-sm text-gray-500">
            Free during early access. No credit card required.
          </p>
        </div>
      </div>
    </section>
  );
}
