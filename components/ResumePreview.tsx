import React from 'react';
import ResumeHeader from './ResumeHeader';
import ResumeEducation from './ResumeEducation';
import ResumeSkills from './ResumeSkills';
import { Resume } from '../types';
import { Download } from 'lucide-react';

interface ResumePreviewProps {
  resume: Resume;
}

export default function ResumePreview({ resume }: ResumePreviewProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="sticky top-8">
      <div className="bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-600 to-blue-700">
          <h2 className="text-white font-bold text-lg">Resume Preview</h2>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg font-semibold transition-all"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Print/PDF</span>
          </button>
        </div>

        <div className="p-8 bg-white min-h-screen">
          <ResumeHeader personalDetails={resume.personalDetails} />
          <ResumeEducation education={resume.education} />
          <ResumeSkills skills={resume.skills} />
        </div>
      </div>
    </div>
  );
}