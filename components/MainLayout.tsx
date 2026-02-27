import React from 'react';
import FormSection from './FormSection';
import ResumePreview from './ResumePreview';
import { Resume, PersonalDetails, Education, Skill } from '../types';

interface MainLayoutProps {
  resume: Resume;
  onPersonalDetailsChange: (details: PersonalDetails) => void;
  onEducationChange: (education: Education[]) => void;
  onSkillsChange: (skills: Skill[]) => void;
}

export default function MainLayout({
  resume,
  onPersonalDetailsChange,
  onEducationChange,
  onSkillsChange
}: MainLayoutProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="order-2 lg:order-1">
          <FormSection
            personalDetails={resume.personalDetails}
            education={resume.education}
            skills={resume.skills}
            onPersonalDetailsChange={onPersonalDetailsChange}
            onEducationChange={onEducationChange}
            onSkillsChange={onSkillsChange}
          />
        </div>
        <div className="order-1 lg:order-2">
          <ResumePreview resume={resume} />
        </div>
      </div>
    </div>
  );
}