import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bot, 
  Phone, 
  AlertTriangle, 
  CloudRain, 
  Map, 
  BookOpen, 
  HeartHandshake, 
  Shield,
  Camera
} from 'lucide-react';
import Header from '../components/layout/Header';
import BottomNav from '../components/layout/BottomNav';

const Dashboard = () => {
  const navigate = useNavigate();

  const menuItems = [
    {
      id: 'ai-assistant',
      icon: Bot,
      title: 'AI Emergency Assistant',
      subtitle: 'Coming Soon',
      color: 'from-purple-500 to-purple-700',
      disabled: true,
      onClick: () => {}
    },
    {
      id: 'emergency-hotline',
      icon: Phone,
      title: 'Emergency Hotline',
      subtitle: 'Quick access to numbers',
      color: 'from-red-500 to-red-700',
      onClick: () => navigate('/emergency-hotline')
    },
    {
      id: 'report-incident',
      icon: AlertTriangle,
      title: 'Report an Incident',
      subtitle: 'Submit incident reports',
      color: 'from-yellow-500 to-orange-500',
      onClick: () => navigate('/report-incident')
    },
    {
      id: 'typhoon-dashboard',
      icon: CloudRain,
      title: 'Typhoon Dashboard',
      subtitle: 'Live monitoring',
      color: 'from-cyan-500 to-blue-600',
      onClick: () => navigate('/typhoon-dashboard')
    },
    {
      id: 'pio-duran-map',
      icon: Map,
      title: 'Pio Duran Map',
      subtitle: 'Evacuation centers',
      color: 'from-green-500 to-emerald-600',
      onClick: () => navigate('/map')
    },
    {
      id: 'disaster-preparedness',
      icon: BookOpen,
      title: 'Disaster Preparedness',
      subtitle: 'Guidelines & tips',
      color: 'from-blue-500 to-indigo-600',
      onClick: () => navigate('/disaster-guidelines')
    },
    {
      id: 'support-resources',
      icon: HeartHandshake,
      title: 'Support Resources',
      subtitle: 'Help & information',
      color: 'from-pink-500 to-rose-600',
      onClick: () => navigate('/support-resources')
    },
    {
      id: 'emergency-plan',
      icon: Shield,
      title: 'Emergency Plan',
      subtitle: 'Family safety plans',
      color: 'from-amber-500 to-orange-600',
      onClick: () => navigate('/emergency-plan')
    },
    {
      id: 'geotag-camera',
      icon: Camera,
      title: 'GeoTag Camera',
      subtitle: 'Capture with location',
      color: 'from-teal-500 to-cyan-600',
      onClick: () => navigate('/geotag-camera')
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950">
      <Header title="Dashboard" subtitle="Quick Access Menu" />

      <main className="px-4 pt-4 pb-24">
        <div className="grid grid-cols-2 gap-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={item.onClick}
                disabled={item.disabled}
                className={`relative flex flex-col items-center justify-center p-4 rounded-2xl bg-gradient-to-br ${item.color} shadow-lg transition-all duration-300 ${
                  item.disabled 
                    ? 'opacity-60 cursor-not-allowed' 
                    : 'hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]'
                }`}
              >
                {item.disabled && (
                  <span className="absolute top-2 right-2 text-[10px] bg-white/30 px-2 py-0.5 rounded-full text-white font-medium">
                    Soon
                  </span>
                )}
                <div className="p-3 bg-white/20 rounded-xl mb-2">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-sm font-bold text-white text-center leading-tight">
                  {item.title}
                </h3>
                <p className="text-[10px] text-white/70 text-center mt-1">
                  {item.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Dashboard;
