import { Zap, Shield, Smartphone, Headphones } from 'lucide-react';

const benefits = [
  {
    icon: Zap,
    title: 'Lightning Fast Setup',
    description: 'Create your first lead capture form in under 60 seconds. No technical skills required.',
  },
  {
    icon: Shield,
    title: 'Never Lose a Lead',
    description: 'Every inquiry is automatically saved and organized. Get instant email notifications.',
  },
  {
    icon: Smartphone,
    title: 'Works Everywhere',
    description: 'Your forms look great on any device. Leads can inquire from phone, tablet, or desktop.',
  },
  {
    icon: Headphones,
    title: 'Agent-Focused Design',
    description: 'Built specifically for real estate agents. No CRM complexity, just what you need.',
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
            Why Choose Urkeys
          </span>
          <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
            Built for Agents, by Agents
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            We stripped away the complexity of traditional CRMs to give you 
            exactly what you need to capture and manage leads.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="flex gap-6 p-6 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-lg hover:border-gray-200 transition-all"
            >
              <div className="flex-shrink-0">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <benefit.icon className="h-7 w-7" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Stats */}
        <div className="mt-20 grid gap-8 md:grid-cols-3 text-center">
          <div className="p-6">
            <div className="text-4xl font-bold text-blue-600 mb-2">60s</div>
            <div className="text-gray-600">Average setup time</div>
          </div>
          <div className="p-6">
            <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
            <div className="text-gray-600">Lead capture rate</div>
          </div>
          <div className="p-6">
            <div className="text-4xl font-bold text-blue-600 mb-2">$0</div>
            <div className="text-gray-600">Cost to get started</div>
          </div>
        </div>
      </div>
    </section>
  );
}
