import { MailX, UserX, Clock, AlertTriangle } from 'lucide-react';

const problems = [
  {
    icon: MailX,
    title: 'Inquiries Get Buried',
    description: 'Lead emails pile up in your inbox, making it impossible to track who needs a follow-up.',
  },
  {
    icon: UserX,
    title: 'Lost Opportunities',
    description: 'Without a system, potential buyers slip through the cracks and work with other agents.',
  },
  {
    icon: Clock,
    title: 'Wasted Time',
    description: 'Manually copying lead info into spreadsheets takes hours you could spend closing deals.',
  },
  {
    icon: AlertTriangle,
    title: 'Missed Follow-ups',
    description: 'No reminders mean hot leads go cold while you juggle multiple clients.',
  },
];

export function Problem() {
  return (
    <section id="problem" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            The Real Estate Lead Problem
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Every day, agents lose potential clients because they lack a simple system 
            to capture and manage inquiries.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="group relative rounded-xl border border-gray-200 bg-white p-6 hover:shadow-lg transition-shadow"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-red-100 text-red-600">
                <problem.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {problem.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-red-700">
            <AlertTriangle className="h-4 w-4" />
            <span className="text-sm font-medium">
              Studies show 47% of real estate leads are never followed up
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
