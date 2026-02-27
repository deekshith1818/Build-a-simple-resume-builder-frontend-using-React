import React from 'react';
import { Skill } from '../types';
import { Zap } from 'lucide-react';

interface ResumeSkillsProps {
  skills: Skill[];
}

const SKILL_CATEGORIES = ['Technical', 'Languages', 'Soft Skills', 'Tools', 'Other'];

export default function ResumeSkills({ skills }: ResumeSkillsProps) {
  if (skills.length === 0) return null;

  const groupedSkills = SKILL_CATEGORIES.reduce((acc, cat) => {
    acc[cat] = skills.filter(s => s.category === cat);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-5 h-5 text-blue-600" />
        <h2 className="text-2xl font-bold text-slate-900">Skills</h2>
      </div>

      <div className="space-y-4">
        {Object.entries(groupedSkills).map(([cat, catSkills]) => (
          catSkills.length > 0 && (
            <div key={cat}>
              <h3 className="text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">
                {cat}
              </h3>
              <div className="flex flex-wrap gap-2">
                {catSkills.map((skill, index) => (
                  <span
                    key={skill.id || index}
                    className="inline-block px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-sm font-medium"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  );
}