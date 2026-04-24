import React, { type ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Tag, Package, FileText, Printer } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/selling', icon: Tag, label: 'Selling' },
    { path: '/inventory', icon: Package, label: 'Inventory' },
    { path: '/logs', icon: FileText, label: 'Logs' },
    { path: '/reports', icon: Printer, label: 'Reports' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-primary-orange px-4 py-3 text-center border-b-2 border-deep-black">
        <h1 className="text-deep-black font-bold text-lg uppercase tracking-wide">GLORY'S FOOD HUB</h1>
        <h2 className="text-primary-blue font-bold text-sm uppercase">POS SYSTEM</h2>
      </header>

      {/* Middle Content - Scrollable */}
      <main className="flex-1 overflow-y-auto pb-20 bg-white">
        {children}
      </main>

      {/* Footer Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-deep-black">
        <div className="grid grid-cols-5">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-3 transition-colors ${
                  isActive
                    ? 'bg-primary-orange text-deep-black'
                    : 'bg-white text-deep-black border-r border-deep-black last:border-r-0'
                }`
              }
            >
              <item.icon size={20} strokeWidth={2.5} />
              <span className="text-xs font-semibold mt-1">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Layout;