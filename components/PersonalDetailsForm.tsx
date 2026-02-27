import React from 'react';
import { PersonalDetails } from '../types';
import { Mail, Phone, MapPin, User } from 'lucide-react';

interface PersonalDetailsFormProps {
  personalDetails: PersonalDetails;
  onPersonalDetailsChange: (details: PersonalDetails) => void;
}

export default function PersonalDetailsForm({
  personalDetails,
  onPersonalDetailsChange
}: PersonalDetailsFormProps) {
  const handleChange = (field: keyof PersonalDetails, value: string) => {
    onPersonalDetailsChange({
      ...personalDetails,
      [field]: value
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
          <User className="w-4 h-4 text-blue-600" />
          Full Name
        </label>
        <input
          type="text"
          value={personalDetails.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="John Doe"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
          <Mail className="w-4 h-4 text-blue-600" />
          Email
        </label>
        <input
          type="email"
          value={personalDetails.email}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="john@example.com"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
          <Phone className="w-4 h-4 text-blue-600" />
          Phone
        </label>
        <input
          type="tel"
          value={personalDetails.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
          placeholder="+1 (555) 123-4567"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-blue-600" />
          Location
        </label>
        <input
          type="text"
          value={personalDetails.location}
          onChange={(e) => handleChange('location', e.target.value)}
          placeholder="New York, NY"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Professional Summary</label>
        <textarea
          value={personalDetails.summary}
          onChange={(e) => handleChange('summary', e.target.value)}
          placeholder="Write a brief summary about yourself, your experience, and career goals..."
          rows={4}
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
        />
      </div>
    </div>
  );
}