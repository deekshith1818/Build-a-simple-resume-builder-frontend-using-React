import React from 'react';
import { Education } from '../types';
import { BookOpen } from 'lucide-react';

interface ResumeEducationProps {
  education: Education[];
}

export default function ResumeEducation({ education }: ResumeEducationProps) {
  if (education.length === 0) return null;

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-5 h-5 text-blue-600" />
        <h2 className="text-2xl font-bold text-slate-900">Education</h2>
      </div>

      <div className="space-y-4">
        {education.map((item, index) => (
          <div key={item.id || index} className="border-l-4 border-blue-600 pl-4">
            <div className="flex justify-between items-start mb-1">
              <h3 className="text-lg font-semibold text-slate-900">{item.school}</h3>
              {item.startDate && (
                <span className="text-sm text-slate-600">
                  {item.startDate} {item.endDate ? `- ${item.endDate}` : '- Present'}
                </span>
              )}
            </div>
            <p className="text-slate-700 font-medium">
              {item.degree} {item.field && `in ${item.field}`}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}