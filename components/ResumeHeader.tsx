import React from 'react';
import { PersonalDetails } from '../types';
import { Mail, Phone, MapPin } from 'lucide-react';

interface ResumeHeaderProps {
  personalDetails: PersonalDetails;
}

export default function ResumeHeader({ personalDetails }: ResumeHeaderProps) {
  return (
    <div className="mb-8 pb-8 border-b-2 border-slate-300">
      <h1 className="text-4xl font-bold text-slate-900 mb-2">
        {personalDetails.name || 'Your Name'}
      </h1>

      <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-4">
        {personalDetails.email && (
          <div className="flex items-center gap-1">
            <Mail className="w-4 h-4" />
            {personalDetails.email}
          </div>
        )}
        {personalDetails.phone && (
          <div className="flex items-center gap-1">
            <Phone className="w-4 h-4" />
            {personalDetails.phone}
          </div>
        )}
        {personalDetails.location && (
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {personalDetails.location}
          </div>
        )}
      </div>

      {personalDetails.summary && (
        <p className="text-slate-700 leading-relaxed">
          {personalDetails.summary}
        </p>
      )}
    </div>
  );
}