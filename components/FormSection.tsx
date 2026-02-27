import React, { useState } from 'react';
import PersonalDetailsForm from './PersonalDetailsForm';
import EducationForm from './EducationForm';
import SkillsForm from './SkillsForm';
import { PersonalDetails, Education, Skill } from '../types';
import { User, BookOpen, Zap } from 'lucide-react';

interface FormSectionProps {
  personalDetails: PersonalDetails;
  education: Education[];
  skills: Skill[];
  onPersonalDetailsChange: (details: PersonalDetails) => void;
  onEducationChange: (education: Education[]) => void;
  onSkillsChange: (skills: Skill[]) => void;
}

export default function FormSection({
  personalDetails,
  education,
  skills,
  onPersonalDetailsChange,
  onEducationChange,
  onSkillsChange
}: FormSectionProps) {
  const [activeTab, setActiveTab] = useState<'personal' | 'education' | 'skills'>('personal');

  const tabs = [
    { id: 'personal', label: 'Personal Details', icon: User },
    { id: 'education', label: 'Education', icon: BookOpen },
    { id: 'skills', label: 'Skills', icon: Zap }
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="flex border-b border-slate-200">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 px-4 py-4 font-medium text-sm flex items-center justify-center gap-2 transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="p-6">
        {activeTab === 'personal' && (
          <PersonalDetailsForm
            personalDetails={personalDetails}
            onPersonalDetailsChange={onPersonalDetailsChange}
          />
        )}
        {activeTab === 'education' && (
          <EducationForm
            education={education}
            onEducationChange={onEducationChange}
          />
        )}
        {activeTab === 'skills' && (
          <SkillsForm
            skills={skills}
            onSkillsChange={onSkillsChange}
          />
        )}
      </div>
    </div>
  );
}