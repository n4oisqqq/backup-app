import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, AlertTriangle } from 'lucide-react';
import Header from '../components/layout/Header';
import BottomNav from '../components/layout/BottomNav';
import WeatherWidget from '../components/weather/WeatherWidget';
import { getTimeBasedBackground } from '../utils/helpers';

const Home = () => {
  const navigate = useNavigate();
  const [bgImage, setBgImage] = useState(getTimeBasedBackground());

  useEffect(() => {
    // Update background every minute
    const interval = setInterval(() => {
      setBgImage(getTimeBasedBackground());
    }, 60000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Background Image */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      </div>

      <Header subtitle="Emergency Preparedness" />

      {/* Main Content */}
      <main className="relative flex-1 flex flex-col px-4 pt-4 pb-24 overflow-auto">
        {/* Slogan Section */}
        <div className="mb-6 animate-fade-in">
          <h2 className="text-2xl font-bold text-white drop-shadow-lg">
            Resilient Pio Duran:
          </h2>
          <h3 className="text-xl font-semibold text-yellow-500 drop-shadow-lg mb-2">
            Prepared for Tomorrow
          </h3>
          <p className="text-sm text-white/90 drop-shadow-md leading-relaxed">
            Enhancing disaster preparedness, strengthening community resilience and ensuring safety for all
          </p>
        </div>

        {/* Weather Widget */}
        <div className="mb-6">
          <WeatherWidget lat={13.0293} lon={123.445} />
        </div>

        {/* CTA Buttons */}
        <div className="space-y-3">
          {/* Emergency Hotline Button */}
          <button
            onClick={() => navigate('/emergency-hotline')}
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="p-3 bg-white/20 rounded-xl">
              <Phone className="w-7 h-7 text-white" />
            </div>
            <div className="text-left">
              <h4 className="text-lg font-bold text-white">Emergency Hotline</h4>
              <p className="text-sm text-white/80">Quick access to emergency numbers</p>
            </div>
          </button>

          {/* Report an Incident Button */}
          <button
            onClick={() => navigate('/report-incident')}
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-yellow-500 to-orange-500 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="p-3 bg-white/20 rounded-xl">
              <AlertTriangle className="w-7 h-7 text-white" />
            </div>
            <div className="text-left">
              <h4 className="text-lg font-bold text-white">Report an Incident</h4>
              <p className="text-sm text-white/80">Submit detailed incident reports</p>
            </div>
          </button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Home;
