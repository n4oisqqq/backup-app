import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const Header = ({ title, subtitle, showBack = false, icon: Icon }) => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-950 via-blue-900 to-blue-950 shadow-lg">
      {/* Animated pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
          )}
          
          <img 
            src="/images/logo.webp" 
            alt="MDRRMO Logo" 
            className="w-12 h-12 rounded-full border-2 border-yellow-500 shadow-lg"
          />
          
          <div>
            <h1 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
              {Icon && <Icon className="w-5 h-5 text-yellow-500" />}
              {title || 'MDRRMO PIO DURAN'}
            </h1>
            {subtitle && (
              <p className="text-xs text-yellow-500 font-medium">{subtitle}</p>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
