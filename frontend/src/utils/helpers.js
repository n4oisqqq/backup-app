// Get background image based on time of day
export const getTimeBasedBackground = () => {
  const hour = new Date().getHours();
  
  // p1: Early morning (5-7)
  // p2: Morning (7-10)
  // p3: Midday (10-15) - bright sunny
  // p4: Sunset (15-18) 
  // p5: Night (18-5)
  
  if (hour >= 5 && hour < 7) return '/background/p1.jpeg';
  if (hour >= 7 && hour < 10) return '/background/p2.jpeg';
  if (hour >= 10 && hour < 15) return '/background/p3.jpeg';
  if (hour >= 15 && hour < 18) return '/background/p4.jpeg';
  return '/background/p5.jpeg';
};

// Format date
export const formatDate = (timestamp, format = 'short') => {
  const date = new Date(timestamp * 1000);
  if (format === 'short') {
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  }
  return date.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
};

// Get weather icon based on condition code
export const getWeatherIcon = (code) => {
  if (code >= 200 && code < 300) return 'thunderstorm';
  if (code >= 300 && code < 400) return 'drizzle';
  if (code >= 500 && code < 600) return 'rain';
  if (code >= 600 && code < 700) return 'snow';
  if (code >= 700 && code < 800) return 'mist';
  if (code === 800) return 'clear';
  if (code > 800) return 'clouds';
  return 'clear';
};

// Emergency hotline data
export const emergencyHotlines = [
  { name: 'MDRRMO', number: '(052) 203-5123', description: 'Municipal Disaster Risk Reduction Management Office' },
  { name: 'PSO / Mayor\'s Office', number: '(052) 203-5001', description: 'Public Safety Officer' },
  { name: 'MSWDO', number: '(052) 203-5122', description: 'Municipal Social Welfare and Development Office' },
  { name: 'BFP', number: '(052) 203-5124', description: 'Bureau of Fire Protection' },
  { name: 'PNP', number: '(052) 203-5125', description: 'Philippine National Police' },
  { name: 'Maritime Police', number: '(052) 203-5126', description: 'Maritime Police Station' },
  { name: 'BJMP', number: '(052) 203-5127', description: 'Bureau of Jail Management and Penology' },
  { name: 'PCG', number: '(052) 203-5128', description: 'Philippine Coast Guard' },
  { name: 'RHU', number: '(052) 203-5129', description: 'Rural Health Unit' },
  { name: 'PDMDH', number: '(052) 203-5130', description: 'Pio Duran Memorial District Hospital' },
];

// Incident types
export const incidentTypes = [
  'Fire',
  'Flood',
  'Earthquake',
  'Typhoon',
  'Landslide',
  'Volcanic Activity',
  'Vehicular Accident',
  'Medical Emergency',
  'Crime/Security',
  'Missing Person',
  'Other'
];
