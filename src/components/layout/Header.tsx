
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, Phone, Calendar, ChevronDown } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 10);
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handlePhoneClick = () => {
    if (typeof window !== 'undefined') {
      window.location.href = 'tel:8662272708';
    }
  };

  const handleScheduleClick = () => {
    if (typeof window !== 'undefined') {
      window.open('https://ahealthieryoucounselingcenter.clientsecure.me', '_blank');
    }
  };

  const mainNavigationItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/telehealth', label: 'Telehealth' },
    { href: '/resources', label: 'Resources' },
    { href: '/blog', label: 'Blog' },
    { href: '/faq', label: 'FAQ' },
    { href: '/new-clients', label: 'New Clients' },
    { href: '/client-portal', label: 'Client Portal' },
    { href: '/wellness-dashboard', label: 'Wellness Dashboard' },
    { href: '/#contact', label: 'Contact' }
  ];

  const moreMenuItems = [
    { href: '/therapy-approaches', label: 'Therapy Approaches' },
    { href: '/reviews', label: 'Reviews' },
    { href: '/insurance-fees', label: 'Insurance & Fees' },
    { href: '/credentials', label: 'Credentials' },
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms-of-service', label: 'Terms of Service' },
    { href: '/client-intake', label: 'Client Intake Form' },
    { href: '/insurance-verification', label: 'Insurance Verification' },
    { href: '/mood-assessment', label: 'Mental Health Assessment' },
    { href: '/progress-tracker', label: 'Progress Tracker' }
  ];

  return (
    <header className={`fixed left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-white'
    }`} style={{ top: '120px' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {mainNavigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sage-700 hover:text-sage-900 font-medium transition-colors text-sm whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
            
            {/* More Dropdown */}
            <div className="relative group">
              <button className="flex items-center text-sage-700 hover:text-sage-900 font-medium transition-colors text-sm">
                More
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border border-sage-100">
                <div className="py-2 max-h-96 overflow-y-auto">
                  {moreMenuItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-sage-700 hover:bg-sage-50 hover:text-sage-900 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePhoneClick}
              className="border-sage-300 text-sage-700 hover:bg-sage-50 h-10 px-4"
            >
              <Phone className="h-4 w-4 mr-2" />
              (866) 227-2708
            </Button>
            <Button
              size="sm"
              className="bg-sage-600 hover:bg-sage-700 text-white h-10 px-6"
              onClick={handleScheduleClick}
            >
              <Calendar className="h-4 w-4 mr-2" />
              Schedule
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center justify-between w-full">
            <div className="text-lg font-semibold text-sage-700">Menu</div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="h-10 w-10 p-0"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-sage-100 max-h-96 overflow-y-auto">
              {/* Main Navigation */}
              {mainNavigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-3 text-sage-700 hover:text-sage-900 font-medium text-base border-b border-sage-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Additional Pages */}
              <div className="border-t border-sage-200 pt-2 mt-2">
                <p className="px-3 py-2 text-sm font-semibold text-sage-900 uppercase tracking-wide">More Pages</p>
                {moreMenuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-3 py-2 text-sage-700 hover:text-sage-900 text-sm"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              
              {/* Mobile CTA Buttons */}
              <div className="border-t border-sage-200 pt-4 mt-4 space-y-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-sage-300 text-sage-700 hover:bg-sage-50 h-12"
                  onClick={() => {
                    handlePhoneClick();
                    setIsMenuOpen(false);
                  }}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call (866) 227-2708
                </Button>
                <Button
                  size="sm"
                  className="w-full bg-sage-600 hover:bg-sage-700 text-white h-12"
                  onClick={() => {
                    handleScheduleClick();
                    setIsMenuOpen(false);
                  }}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Appointment
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
