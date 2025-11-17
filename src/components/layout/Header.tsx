import { useState, useRef, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Image } from '../ui/Image';
import { MenuIcon, XIcon, PhoneIcon, ChevronDownIcon } from 'lucide-react';

interface SubMenuItem {
  name: string;
  path: string;
}

interface NavItem {
  name: string;
  path: string;
  submenu?: SubMenuItem[];
}

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems: NavItem[] = [
    {
      name: 'Home',
      path: '/'
    },
    {
      name: 'About Us',
      path: '/about',
      submenu: [
        { name: 'Company History', path: '/about#history' },
        { name: 'Mission and Values', path: '/about#mission' },
        { name: 'Testimonials', path: '/about#testimonials' }
      ]
    },
    {
      name: 'Products',
      path: '/products',
      submenu: [
        { name: 'Standing Seam Metal Roofing', path: '/products#standing-seam' },
        { name: 'Metal Shake Roofing', path: '/products#metal-shake' },
        { name: 'Slate Metal Roofing', path: '/products#slate-metal' }
      ]
    },
    {
      name: 'Our Work',
      path: '/our-work',
      submenu: [
        { name: 'Blogs', path: '/blog' },
        { name: 'Case Studies', path: '/case-studies' },
        { name: 'Project Gallery', path: '/gallery' },
        { name: 'Job Stories', path: '/job-stories' },
        { name: 'Videos', path: '/videos' }
      ]
    },
    {
      name: 'Service Area',
      path: '/service-area',
      submenu: [
        { name: 'Location Map', path: '/service-area#map' },
        { name: 'Social Media Links', path: '/service-area#social' }
      ]
    },
    {
      name: 'Contact',
      path: '/contact'
    }
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Only handle click outside on mobile (where dropdowns are click-based)
      if (openDropdown && isMobile) {
        const ref = dropdownRefs.current[openDropdown];
        if (ref && !ref.contains(event.target as Node)) {
          setOpenDropdown(null);
        }
      }
    };

    if (isMobile) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [openDropdown, isMobile]);

  const handleDropdownToggle = (itemName: string) => {
    setOpenDropdown(openDropdown === itemName ? null : itemName);
  };

  const handleSubmenuClick = () => {
    setOpenDropdown(null);
    setIsMenuOpen(false);
  };
  return <header className="bg-secondary text-white w-full">
      {/* Top bar with contact info */}
      <div className="bg-primary py-2 px-4 md:px-8">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <PhoneIcon size={16} className="mr-2" />
            <span className="text-sm">Call Us: (555) 123-4567</span>
          </div>
          <div>
            <Link to="/estimates" className="text-sm font-bold hover:underline">
              Get a Free Estimate
            </Link>
          </div>
        </div>
      </div>
      {/* Main navigation */}
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center gap-3">
            <Image 
              src="/Logo.png" 
              alt="Quality Metal Roofing" 
              className="h-12 w-auto"
            />
            <span className="text-2xl font-bold">
              <span className="text-primary">Quality</span> Metal Roofing
            </span>
          </Link>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map(item => {
              const hasSubmenu = item.submenu && item.submenu.length > 0;
              return (
                <div
                  key={item.name}
                  className="relative"
                  ref={(el) => {
                    if (hasSubmenu) {
                      dropdownRefs.current[item.name] = el;
                    }
                  }}
                  onMouseEnter={() => {
                    if (hasSubmenu && !isMobile) {
                      setOpenDropdown(item.name);
                    }
                  }}
                  onMouseLeave={() => {
                    if (hasSubmenu && !isMobile) {
                      setOpenDropdown(null);
                    }
                  }}
                >
                  {hasSubmenu ? (
                    <>
                      <button
                        className={`font-medium hover:text-primary transition-colors flex items-center cursor-pointer ${
                          openDropdown === item.name ? 'text-primary' : ''
                        }`}
                        onClick={(e) => {
                          e.preventDefault();
                          if (isMobile) {
                            handleDropdownToggle(item.name);
                          }
                        }}
                      >
                        {item.name}
                        <ChevronDownIcon
                          size={16}
                          className={`ml-1 transition-transform duration-200 ${
                            openDropdown === item.name ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {openDropdown === item.name && (
                        <div 
                          className="absolute top-full left-0 w-64 z-50"
                          style={{ paddingTop: '8px' }}
                        >
                          <div className="bg-white rounded-lg shadow-xl py-2 border border-gray-100">
                            {item.submenu?.map((subItem) => (
                              <Link
                                key={subItem.name}
                                to={subItem.path}
                                className="block px-4 py-2.5 text-gray-700 hover:bg-primary hover:text-white transition-colors text-sm first:rounded-t-lg last:rounded-b-lg"
                                onClick={handleSubmenuClick}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `font-medium hover:text-primary transition-colors ${
                          isActive ? 'text-primary' : ''
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  )}
                </div>
              );
            })}
            <Link to="/estimates" className="bg-primary hover:bg-primary-hover text-white py-2 px-4 rounded font-medium transition-colors">
              Get an Estimate
            </Link>
          </nav>
          {/* Mobile menu button */}
          <button className="md:hidden text-white" onClick={toggleMenu} aria-label="Toggle menu">
            {isMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 pb-6 border-t border-gray-700">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const hasSubmenu = item.submenu && item.submenu.length > 0;
                const isDropdownOpen = openDropdown === item.name;

                return (
                  <div key={item.name} className="flex flex-col">
                    {hasSubmenu ? (
                      <>
                        <button
                          type="button"
                          className={`font-medium hover:text-primary transition-colors flex items-center justify-between px-4 py-2 w-full text-left ${
                            isDropdownOpen ? 'text-primary' : ''
                          }`}
                          onClick={() => handleDropdownToggle(item.name)}
                        >
                          <span>{item.name}</span>
                          <ChevronDownIcon
                            size={16}
                            className={`transition-transform ${
                              isDropdownOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isDropdownOpen && (
                          <div className="pl-6 space-y-1 bg-gray-800/50 py-2 transition-all duration-200">
                            {item.submenu?.map((subItem) => (
                              <Link
                                key={subItem.name}
                                to={subItem.path}
                                className="block px-4 py-2 text-sm hover:text-primary transition-colors"
                                onClick={handleSubmenuClick}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                          `font-medium hover:text-primary transition-colors px-4 py-2 ${
                            isActive ? 'text-primary' : ''
                          }`
                        }
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </NavLink>
                    )}
                  </div>
                );
              })}
              <Link
                to="/estimates"
                className="bg-primary hover:bg-primary-hover text-white py-2 px-4 rounded font-medium transition-colors text-center mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Get an Estimate
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>;
};