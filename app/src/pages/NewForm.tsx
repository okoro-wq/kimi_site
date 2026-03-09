import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Loader2, 
  LogOut, 
  Home, 
  LayoutDashboard, 
  FileText, 
  ArrowLeft, 
  Check,
  Copy,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { createForm } from '@/lib/supabase';
// Form field options for reference
// import { PROPERTY_INTERESTS, BUDGET_RANGES } from '@/types';

export function NewForm() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdForm, setCreatedForm] = useState<{ slug: string; title: string } | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    
    setIsSubmitting(true);
    
    try {
      const form = await createForm(user.id, title);
      setCreatedForm({ slug: form.slug, title: form.title });
    } catch (error) {
      console.error('Error creating form:', error);
    } finally {
      setIsSubmitting(false);
    }
  }

  function copyLink() {
    if (!createdForm) return;
    const url = `${window.location.origin}/f/${createdForm.slug}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (createdForm) {
    const formUrl = `${window.location.origin}/f/${createdForm.slug}`;
    
    return (
      <div className="min-h-screen bg-gray-50 flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r hidden lg:block">
          <div className="p-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                <Home className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Urkeys</span>
            </Link>
          </div>
          
          <nav className="px-4 py-4 space-y-1">
            <Link to="/dashboard">
              <Button variant="ghost" className="w-full justify-start text-gray-600">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </Link>
            <Link to="/forms">
              <Button variant="secondary" className="w-full justify-start">
                <FileText className="mr-2 h-4 w-4" />
                Forms
              </Button>
            </Link>
          </nav>
          
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-sm font-medium text-blue-600">
                  {user?.full_name?.[0] || user?.email?.[0] || 'U'}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user?.full_name || user?.email}
                </p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-gray-600"
              onClick={signOut}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6 lg:p-8">
            <div className="max-w-2xl mx-auto">
              <Card className="text-center">
                <CardContent className="pt-8 pb-8">
                  <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <Check className="h-8 w-8 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Form Created!
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Your form "{createdForm.title}" is ready to share.
                  </p>
                  
                  <div className="bg-gray-50 rounded-lg p-4 mb-6">
                    <p className="text-sm text-gray-500 mb-2">Your form link:</p>
                    <div className="flex gap-2">
                      <Input 
                        value={formUrl} 
                        readOnly 
                        className="flex-1 bg-white"
                      />
                      <Button variant="outline" onClick={copyLink}>
                        {copied ? 'Copied!' : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={() => window.open(`/f/${createdForm.slug}`, '_blank')}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Form
                    </Button>
                    <Button variant="outline" onClick={() => navigate('/forms')}>
                      Back to Forms
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r hidden lg:block">
        <div className="p-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <Home className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Urkeys</span>
          </Link>
        </div>
        
        <nav className="px-4 py-4 space-y-1">
          <Link to="/dashboard">
            <Button variant="ghost" className="w-full justify-start text-gray-600">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Dashboard
            </Button>
          </Link>
          <Link to="/forms">
            <Button variant="secondary" className="w-full justify-start">
              <FileText className="mr-2 h-4 w-4" />
              Forms
            </Button>
          </Link>
        </nav>
        
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
              <span className="text-sm font-medium text-blue-600">
                {user?.full_name?.[0] || user?.email?.[0] || 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user?.full_name || user?.email}
              </p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-gray-600"
            onClick={signOut}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white border-b p-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <Home className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Urkeys</span>
          </Link>
          <Button variant="ghost" size="sm" onClick={signOut}>
            <LogOut className="h-5 w-5" />
          </Button>
        </header>

        <div className="p-6 lg:p-8">
          <div className="max-w-3xl mx-auto">
            {/* Back Link */}
            <Link to="/forms" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Forms
            </Link>

            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900">Create New Form</h1>
              <p className="text-gray-600">Create a form to capture property inquiries</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {/* Form Builder */}
              <Card>
                <CardHeader>
                  <CardTitle>Form Details</CardTitle>
                  <CardDescription>
                    Give your form a name to help you identify it
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Form Title *</Label>
                      <Input
                        id="title"
                        placeholder="e.g., Downtown Listings"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                      />
                      <p className="text-xs text-gray-500">
                        This will be shown at the top of your form
                      </p>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-blue-600 hover:bg-blue-700"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Creating...
                        </>
                      ) : (
                        'Create Form'
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Form Preview */}
              <div>
                <p className="text-sm font-medium text-gray-700 mb-4">Form Preview</p>
                <Card className="border-2 border-dashed">
                  <CardContent className="p-6">
                    <div className="text-center mb-6">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {title || 'Property Inquiry'}
                      </h3>
                      <p className="text-sm text-gray-500">Fill out the form below</p>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-1">
                        <Label className="text-xs">Full Name *</Label>
                        <div className="h-9 bg-gray-100 rounded border border-gray-200"></div>
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Email *</Label>
                        <div className="h-9 bg-gray-100 rounded border border-gray-200"></div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label className="text-xs">Property Interest *</Label>
                          <div className="h-9 bg-gray-100 rounded border border-gray-200"></div>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Budget Range *</Label>
                          <div className="h-9 bg-gray-100 rounded border border-gray-200"></div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Message</Label>
                        <div className="h-20 bg-gray-100 rounded border border-gray-200"></div>
                      </div>

                      <div className="h-10 bg-blue-600 rounded text-white flex items-center justify-center text-sm font-medium">
                        Submit Inquiry
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="mt-4 space-y-2">
                  <p className="text-sm font-medium text-gray-700">Form Fields (Fixed):</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Full Name</Badge>
                    <Badge variant="outline">Email</Badge>
                    <Badge variant="outline">Phone</Badge>
                    <Badge variant="outline">Property Interest</Badge>
                    <Badge variant="outline">Budget Range</Badge>
                    <Badge variant="outline">Message</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
