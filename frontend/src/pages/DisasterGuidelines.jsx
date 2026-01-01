import React from 'react';
import { BookOpen, ChevronRight } from 'lucide-react';
import Header from '../components/layout/Header';
import BottomNav from '../components/layout/BottomNav';

const DisasterGuidelines = () => {
  const guidelines = [
    {
      title: 'Typhoon Preparedness',
      items: [
        'Store enough food and water for at least 3 days',
        'Secure important documents in waterproof containers',
        'Know your evacuation route and nearest shelter',
        'Charge all devices and prepare flashlights'
      ]
    },
    {
      title: 'Earthquake Safety',
      items: [
        'DROP, COVER, and HOLD ON',
        'Stay away from windows and heavy objects',
        'If outdoors, move to an open area',
        'After shaking stops, check for injuries'
      ]
    },
    {
      title: 'Flood Awareness',
      items: [
        'Move to higher ground immediately',
        'Never walk or drive through flood waters',
        'Disconnect electrical appliances',
        'Listen to official announcements'
      ]
    },
    {
      title: 'Fire Emergency',
      items: [
        'Alert everyone and evacuate immediately',
        'Stay low to avoid smoke inhalation',
        'Feel doors before opening - if hot, find another way',
        'Call emergency services once safe'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950">
      <Header title="Disaster Preparedness" subtitle="Guidelines & Tips" showBack icon={BookOpen} />

      <main className="px-4 pt-4 pb-24 space-y-4">
        {guidelines.map((section, index) => (
          <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
            <div className="p-4 bg-white/5 border-b border-white/10">
              <h3 className="font-bold text-white">{section.title}</h3>
            </div>
            <ul className="p-4 space-y-3">
              {section.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <ChevronRight className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </main>

      <BottomNav />
    </div>
  );
};

export default DisasterGuidelines;
