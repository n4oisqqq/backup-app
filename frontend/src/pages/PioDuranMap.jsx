import React from 'react';
import { Map, AlertCircle } from 'lucide-react';
import Header from '../components/layout/Header';
import BottomNav from '../components/layout/BottomNav';

const PioDuranMap = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950">
      <Header title="Pio Duran Map" subtitle="Evacuation Centers" showBack icon={Map} />

      <main className="px-4 pt-4 pb-24">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
          <div className="flex flex-col items-center text-center">
            <div className="p-4 bg-green-500/20 rounded-full mb-4">
              <Map className="w-12 h-12 text-green-400" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Coming Soon</h2>
            <p className="text-white/70 text-sm">
              Interactive map showing evacuation centers and safe zones will be available soon.
            </p>
          </div>
        </div>

        <div className="mt-4 p-4 bg-yellow-500/20 border border-yellow-500/30 rounded-xl">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-white/80">
              Contact MDRRMO or your barangay for evacuation center locations.
            </p>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default PioDuranMap;
