import React from 'react';
import { Shield, CheckCircle } from 'lucide-react';
import Header from '../components/layout/Header';
import BottomNav from '../components/layout/BottomNav';

const EmergencyPlan = () => {
  const planSteps = [
    {
      step: 1,
      title: 'Identify Meeting Points',
      description: 'Choose two meeting locations: one near your home and one outside your neighborhood'
    },
    {
      step: 2,
      title: 'Emergency Contacts',
      description: 'Create a list of emergency contacts and share with all family members'
    },
    {
      step: 3,
      title: 'Prepare Go-Bag',
      description: 'Pack essential items: water, food, first aid kit, documents, and medications'
    },
    {
      step: 4,
      title: 'Know Evacuation Routes',
      description: 'Map out multiple evacuation routes from your home and workplace'
    },
    {
      step: 5,
      title: 'Practice Drills',
      description: 'Conduct regular emergency drills with your family, at least twice a year'
    },
    {
      step: 6,
      title: 'Special Needs',
      description: 'Plan for elderly family members, children, persons with disabilities, and pets'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950">
      <Header title="Emergency Plan" subtitle="Family Safety" showBack icon={Shield} />

      <main className="px-4 pt-4 pb-24">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10 mb-4">
          <h2 className="text-lg font-bold text-white mb-2">Create Your Family Emergency Plan</h2>
          <p className="text-sm text-white/70">Follow these steps to ensure your family is prepared for any emergency.</p>
        </div>

        <div className="space-y-3">
          {planSteps.map((item) => (
            <div key={item.step} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 flex items-start gap-4">
              <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-blue-950">{item.step}</span>
              </div>
              <div>
                <h3 className="font-bold text-white mb-1">{item.title}</h3>
                <p className="text-sm text-white/60">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default EmergencyPlan;
