
import React from 'react';
import { UserLevel } from '../../types';
import { hasApiKey } from '../../services/geminiService';

interface NavbarProps {
  userLevel: UserLevel;
  grade: number;
  onOpenSettings: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ userLevel, grade, onOpenSettings }) => {
  const hasKey = hasApiKey();

  return (
    <nav className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center text-white text-xl">
          <i className="fas fa-graduation-cap"></i>
        </div>
        <div>
          <h1 className="font-bold text-xl text-slate-800 tracking-tight">E-Grammar Master</h1>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Premium Learning Platform</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* API Key Settings Button */}
        <button
          onClick={onOpenSettings}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 transition-all group ${hasKey
              ? 'border-green-200 bg-green-50 hover:border-green-300'
              : 'border-red-200 bg-red-50 hover:border-red-300 animate-pulse'
            }`}
        >
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${hasKey ? 'bg-green-500' : 'bg-red-500'
            } text-white`}>
            <i className={`fas ${hasKey ? 'fa-check' : 'fa-key'} text-sm`}></i>
          </div>
          <div className="text-left hidden sm:block">
            <p className={`text-xs font-bold ${hasKey ? 'text-green-700' : 'text-red-600'}`}>
              {hasKey ? 'API Key Active' : 'Lấy API key để sử dụng app'}
            </p>
            <p className="text-xs text-slate-400">Settings</p>
          </div>
          <i className="fas fa-cog text-slate-300 group-hover:rotate-90 transition-transform duration-300"></i>
        </button>

        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full border border-blue-100">
            <i className="fas fa-id-badge text-sm"></i>
            <span className="text-sm font-semibold">Lớp {grade}</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-1.5 bg-orange-50 text-orange-600 rounded-full border border-orange-100">
            <i className="fas fa-chart-line text-sm"></i>
            <span className="text-sm font-semibold">{userLevel}</span>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-slate-100 bg-slate-50 flex items-center justify-center overflow-hidden cursor-pointer hover:border-blue-400 transition-colors">
            <img src="https://picsum.photos/100/100?random=1" alt="Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
