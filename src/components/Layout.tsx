import React from 'react';
import { Home, User, PlusCircle, BookCheck, Grid3X3 } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900 pb-20">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 shadow-md sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <BookCheck className="w-6 h-6" />
            MIT Smart Campus
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 max-w-md mx-auto w-full">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-20 pb-safe">
        <div className="flex justify-around items-center p-2">
          <Link to="/" className={`flex flex-col items-center p-2 rounded-lg ${isActive('/') ? 'text-blue-600' : 'text-gray-500'}`}>
            <Home className="w-6 h-6" />
            <span className="text-xs mt-1">Dashboard</span>
          </Link>
          <Link to="/tasks" className={`flex flex-col items-center p-2 rounded-lg ${isActive('/tasks') ? 'text-blue-600' : 'text-gray-500'}`}>
            <BookCheck className="w-6 h-6" />
            <span className="text-xs mt-1">Tasks</span>
          </Link>
          <Link to="/add" className={`flex flex-col items-center p-2 -mt-8 bg-blue-600 rounded-full shadow-lg text-white border-4 border-gray-50`}>
            <PlusCircle className="w-8 h-8" />
          </Link>
          <Link to="/menu" className={`flex flex-col items-center p-2 rounded-lg ${isActive('/menu') || location.pathname.startsWith('/menu/') ? 'text-blue-600' : 'text-gray-500'}`}>
            <Grid3X3 className="w-6 h-6" />
            <span className="text-xs mt-1">Menu</span>
          </Link>
          <Link to="/profile" className={`flex flex-col items-center p-2 rounded-lg ${isActive('/profile') ? 'text-blue-600' : 'text-gray-500'}`}>
            <User className="w-6 h-6" />
            <span className="text-xs mt-1">Profile</span>
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Layout;
