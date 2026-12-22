
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

function Header({ onBookingClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Community Outreach', path: '/community-outreach' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Contact', path: '#contact' }
  ];

  const handleNavClick = (e, path) => {
    if (path.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(path);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/' + path);
        window.setTimeout(() => document.querySelector(path)?.scrollIntoView({ behavior: 'smooth' }), 120);
      }
      setIsSheetOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl transition-all duration-300 ${
        isScrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 xl:px-8 2xl:px-10">
        <div className="flex h-16 min-w-0 items-center justify-between gap-4 sm:h-[4.5rem] lg:h-20">
          <Link to="/" className="flex shrink-0 items-center group">
            <img
              src="/Susthodisha%20Health%20Initiative%20Logo.png"
              alt="Susthodisha logo"
              className="h-auto w-[150px] max-h-12 object-contain transition-transform duration-300 group-hover:scale-105 sm:w-[175px] sm:max-h-14 lg:w-[205px] lg:max-h-16"
            />
          </Link>

          <nav className="hidden min-w-0 flex-1 items-center justify-center gap-3 xl:flex 2xl:gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className={`whitespace-nowrap text-[13px] font-semibold text-slate-700 transition-all duration-200 hover:text-primary 2xl:text-sm ${
                  location.pathname === link.path
                    ? 'text-primary font-semibold'
                     : 'text-slate-700'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center justify-end gap-2 xl:flex 2xl:gap-3">
            <Button
              onClick={onBookingClick}
              className="whitespace-nowrap bg-primary px-3 text-sm hover:bg-primary/90 text-primary-foreground transition-all duration-200 active:scale-[0.98] 2xl:px-4"
            >
              Book appointment
            </Button>
            <a
              href="https://chat.whatsapp.com/CzN6OqYfasGIypazZCBq6c?s=cl&p=a&iam=2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 text-sm font-semibold text-black shadow-sm transition-colors duration-200 hover:bg-slate-50 hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 2xl:px-4"
            >
              Join WhatsApp
            </a>
          </div>

          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild className="xl:hidden">
              <Button variant="ghost" size="icon" className="text-slate-800 hover:bg-slate-100 hover:text-primary">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px]">
              <div className="flex flex-col gap-6 mt-8">
                <img
                  src="/Susthodisha%20Health%20Initiative%20Logo.png"
                  alt="Susthodisha logo"
                  className="mb-4 h-auto w-[190px] max-h-20 object-contain"
                />
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.path}
                    onClick={(e) => handleNavClick(e, link.path)}
                    className={`text-lg font-medium transition-colors duration-200 ${
                      location.pathname === link.path
                        ? 'text-primary font-semibold'
                        : 'text-foreground hover:text-primary'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
                <Button
                  onClick={() => {
                    onBookingClick();
                    setIsSheetOpen(false);
                  }}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mt-4 transition-all duration-200 active:scale-[0.98]"
                >
                  Book appointment
                </Button>
                <a
                  href="https://chat.whatsapp.com/CzN6OqYfasGIypazZCBq6c?s=cl&p=a&iam=2"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsSheetOpen(false)}
                  className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-black shadow-sm transition-colors duration-200 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Join WhatsApp
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export default Header;
