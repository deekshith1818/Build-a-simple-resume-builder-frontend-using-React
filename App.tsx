import React, { useState } from 'react';
import Header from './components/Header';
import MainLayout from './components/MainLayout';
import { Resume, PersonalDetails, Education, Skill } from './types';

export default function App() {
  const [resume, setResume] = useState<Resume>({
    personalDetails: {
      name: '',
      email: '',
      phone: '',
      location: '',
      summary: ''
    },
    education: [],
    skills: []
  });

  const updatePersonalDetails = (details: PersonalDetails) => {
    setResume(prev => ({
      ...prev,
      personalDetails: details
    }));
  };

  const updateEducation = (education: Education[]) => {
    setResume(prev => ({
      ...prev,
      education
    }));
  };

  const updateSkills = (skills: Skill[]) => {
    setResume(prev => ({
      ...prev,
      skills
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header />
      <MainLayout
        resume={resume}
        onPersonalDetailsChange={updatePersonalDetails}
        onEducationChange={updateEducation}
        onSkillsChange={updateSkills}
      />
    </div>
  );
}