import { FormInput, Bell, BarChart3, Share2 } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: FormInput,
    title: 'Create Your Form',
    description: 'Build a professional property inquiry form in under 60 seconds. No design skills needed.',
  },
  {
    number: '02',
    icon: Share2,
    title: 'Share Anywhere',
    description: 'Get a unique link to share on social media, email, or your website.',
  },
  {
    number: '03',
    icon: Bell,
    title: 'Get Notified Instantly',
    description: 'Receive an email the moment someone submits an inquiry. Never miss a lead again.',
  },
  {
    number: '04',
    icon: BarChart3,
    title: 'Manage in Dashboard',
    description: 'View all leads in one place. Search, filter, and export to CSV with one click.',
  },
];

export function Solution() {
  return (
    <section id="solution" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
            How It Works
          </span>
          <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
            Simple. Fast. Effective.
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Urkeys replaces your messy inbox with a clean, organized system 
            that captures every lead automatically.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-blue-200 -translate-y-1/2 z-0"></div>
              )}
              
              <div className="relative z-10 bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow h-full">
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                    <step.icon className="h-6 w-6" />
                  </div>
                  <span className="text-4xl font-bold text-blue-100">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
