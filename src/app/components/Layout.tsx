import { Outlet, Link, useLocation } from 'react-router';
import { Search, Users, Globe, Bell } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { Button } from './ui/button';

export function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Sidebar />
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center hidden md:flex">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-gray-900 text-lg">Dashboard</h1>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
               {/* Search Icon for Mobile */}
              <Button variant="ghost" size="icon" className="md:hidden">
                <Search className="w-5 h-5 text-gray-600" />
              </Button>
              
              {/* Desktop Search Bar */}
              <div className="hidden md:flex relative mr-4">
                 <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                 <input 
                    type="text" 
                    placeholder="Rechercher un métier..." 
                    className="pl-9 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                 />
              </div>

              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto">
        <Outlet />
      </main>

      <BottomNav />
    </div>
  );
}
