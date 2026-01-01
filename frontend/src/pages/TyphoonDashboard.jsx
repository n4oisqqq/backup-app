import React from 'react';
import { CloudRain, AlertCircle } from 'lucide-react';
import Header from '../components/layout/Header';
import BottomNav from '../components/layout/BottomNav';

const TyphoonDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950">
      <Header title="Typhoon Dashboard" subtitle="Live Monitoring" showBack icon={CloudRain} />

      <main className="px-4 pt-4 pb-24">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
          <div className="flex flex-col items-center text-center">
            <div className="p-4 bg-cyan-500/20 rounded-full mb-4">
              <CloudRain className="w-12 h-12 text-cyan-400" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Coming Soon</h2>
            <p className="text-white/70 text-sm">
              Real-time typhoon tracking and weather alerts will be available in a future update.
            </p>
          </div>
        </div>

        <div className="mt-4 p-4 bg-yellow-500/20 border border-yellow-500/30 rounded-xl">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-white/80">
              For now, please monitor official weather updates from PAGASA and local authorities.
            </p>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default TyphoonDashboard;
