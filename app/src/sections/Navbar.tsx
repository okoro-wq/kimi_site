import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Home } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, signOut } = useAuth();
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <Home className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Urkeys</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-6">
            {isLandingPage && (
              <>
                <a href="#problem" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                  Problem
                </a>
                <a href="#solution" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                  Solution
                </a>
                <a href="#benefits" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                  Benefits
                </a>
              </>
            )}
            
            {user ? (
              <>
                <Link to="/dashboard">
                  <Button variant="ghost" className="text-sm font-medium">
                    Dashboard
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  onClick={signOut}
                  className="text-sm font-medium"
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" className="text-sm font-medium">
                    Log In
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-sm font-medium">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t py-4">
            <div className="flex flex-col gap-4">
              {isLandingPage && (
                <>
                  <a 
                    href="#problem" 
                    className="text-sm font-medium text-gray-600 hover:text-gray-900"
                    onClick={() => setIsOpen(false)}
                  >
                    Problem
                  </a>
                  <a 
                    href="#solution" 
                    className="text-sm font-medium text-gray-600 hover:text-gray-900"
                    onClick={() => setIsOpen(false)}
                  >
                    Solution
                  </a>
                  <a 
                    href="#benefits" 
                    className="text-sm font-medium text-gray-600 hover:text-gray-900"
                    onClick={() => setIsOpen(false)}
                  >
                    Benefits
                  </a>
                </>
              )}
              
              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">Dashboard</Button>
                  </Link>
                  <Button variant="outline" onClick={signOut} className="w-full">
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start">Log In</Button>
                  </Link>
                  <Link to="/signup" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">Get Started</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
