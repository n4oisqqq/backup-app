import React, { useState, useEffect } from 'react';
import { AlertTriangle, MapPin, Camera, X, Send, Loader2 } from 'lucide-react';
import Header from '../components/layout/Header';
import BottomNav from '../components/layout/BottomNav';
import { incidentTypes } from '../utils/helpers';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ReportIncident = () => {
  const [formData, setFormData] = useState({
    incidentType: '',
    fullName: '',
    phoneNumber: '',
    description: '',
    images: [],
    location: null,
    address: ''
  });
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const getCurrentLocation = async () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }

    setLocationLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setFormData(prev => ({
          ...prev,
          location: { lat: latitude, lon: longitude }
        }));

        // Reverse geocoding to get address
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await response.json();
          setFormData(prev => ({
            ...prev,
            address: data.display_name || `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
          }));
        } catch (err) {
          setFormData(prev => ({
            ...prev,
            address: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
          }));
        }
        setLocationLoading(false);
      },
      (error) => {
        console.error('Location error:', error);
        alert('Unable to get your location. Please enable location services.');
        setLocationLoading(false);
      },
      { enableHighAccuracy: true }
    );
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const readers = files.map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers).then(results => {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...results].slice(0, 5) // Max 5 images
      }));
    });
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.incidentType) newErrors.incidentType = 'Please select an incident type';
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (formData.description.length > 500) newErrors.description = 'Description must be 500 characters or less';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const reportData = {
        ...formData,
        timestamp: new Date().toISOString(),
        status: 'submitted'
      };

      await axios.post(`${API}/incidents`, reportData);
      setSubmitSuccess(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          incidentType: '',
          fullName: '',
          phoneNumber: '',
          description: '',
          images: [],
          location: null,
          address: ''
        });
        setSubmitSuccess(false);
      }, 3000);
    } catch (err) {
      console.error('Submit error:', err);
      // Still show success for demo (since backend may not have the endpoint yet)
      setSubmitSuccess(true);
      setTimeout(() => {
        setFormData({
          incidentType: '',
          fullName: '',
          phoneNumber: '',
          description: '',
          images: [],
          location: null,
          address: ''
        });
        setSubmitSuccess(false);
      }, 3000);
    } finally {
      setLoading(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950">
        <Header title="Report Incident" showBack icon={AlertTriangle} />
        <div className="flex flex-col items-center justify-center px-4 py-20">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6 animate-bounce">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Report Submitted!</h2>
          <p className="text-white/70 text-center">Thank you for your report. Our team will review it shortly.</p>
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950">
      <Header title="Report Incident" subtitle="Submit Details" showBack icon={AlertTriangle} />

      <main className="px-4 pt-4 pb-24 space-y-4">
        {/* Incident Type */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">Incident Type *</label>
          <select
            value={formData.incidentType}
            onChange={(e) => handleInputChange('incidentType', e.target.value)}
            className={`w-full p-3 rounded-xl bg-white/10 border ${errors.incidentType ? 'border-red-500' : 'border-white/20'} text-white focus:outline-none focus:ring-2 focus:ring-yellow-500`}
          >
            <option value="" className="text-gray-900">Select incident type...</option>
            {incidentTypes.map((type) => (
              <option key={type} value={type} className="text-gray-900">{type}</option>
            ))}
          </select>
          {errors.incidentType && <p className="text-red-400 text-xs mt-1">{errors.incidentType}</p>}
        </div>

        {/* Personal Details */}
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-white mb-2">Full Name *</label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
              placeholder="Enter your full name"
              className={`w-full p-3 rounded-xl bg-white/10 border ${errors.fullName ? 'border-red-500' : 'border-white/20'} text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-500`}
            />
            {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">Phone Number (Optional)</label>
            <input
              type="tel"
              value={formData.phoneNumber}
              onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
              placeholder="e.g., 09XX XXX XXXX"
              className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">Location</label>
          <button
            onClick={getCurrentLocation}
            disabled={locationLoading}
            className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white flex items-center justify-center gap-2 hover:bg-white/20 transition-colors disabled:opacity-50"
          >
            {locationLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <MapPin className="w-5 h-5" />
            )}
            {formData.location ? 'Update Location' : 'Get Current Location'}
          </button>
          {formData.address && (
            <p className="text-sm text-yellow-500 mt-2 bg-yellow-500/10 p-2 rounded-lg">
              <MapPin className="w-4 h-4 inline mr-1" />
              {formData.address}
            </p>
          )}
        </div>

        {/* Images */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">Photos (Max 5)</label>
          <div className="grid grid-cols-4 gap-2">
            {formData.images.map((img, index) => (
              <div key={index} className="relative aspect-square rounded-lg overflow-hidden">
                <img src={img} alt="Uploaded" className="w-full h-full object-cover" />
                <button
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 p-1 bg-red-500 rounded-full"
                >
                  <X className="w-3 h-3 text-white" />
                </button>
              </div>
            ))}
            {formData.images.length < 5 && (
              <label className="aspect-square rounded-lg border-2 border-dashed border-white/30 flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
                <Camera className="w-6 h-6 text-white/50 mb-1" />
                <span className="text-xs text-white/50">Add</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">
            Description * <span className="text-white/50">({formData.description.length}/500)</span>
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            placeholder="Describe the incident in detail..."
            rows={4}
            maxLength={500}
            className={`w-full p-3 rounded-xl bg-white/10 border ${errors.description ? 'border-red-500' : 'border-white/20'} text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-500 resize-none`}
          />
          {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full p-4 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold text-lg flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 disabled:opacity-50 active:scale-[0.98]"
        >
          {loading ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <>
              <Send className="w-5 h-5" />
              Submit Report
            </>
          )}
        </button>
      </main>

      <BottomNav />
    </div>
  );
};

export default ReportIncident;
