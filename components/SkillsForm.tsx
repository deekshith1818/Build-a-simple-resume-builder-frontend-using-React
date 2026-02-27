import React, { useState } from 'react';
import { Skill } from '../types';
import { Plus, Trash2 } from 'lucide-react';

interface SkillsFormProps {
  skills: Skill[];
  onSkillsChange: (skills: Skill[]) => void;
}

const SKILL_CATEGORIES = ['Technical', 'Languages', 'Soft Skills', 'Tools', 'Other'];

export default function SkillsForm({
  skills,
  onSkillsChange
}: SkillsFormProps) {
  const [skillName, setSkillName] = useState('');
  const [category, setCategory] = useState('Technical');

  const handleAddSkill = () => {
    if (skillName.trim()) {
      const newSkill: Skill = {
        id: Date.now().toString(),
        name: skillName,
        category
      };
      onSkillsChange([...skills, newSkill]);
      setSkillName('');
      setCategory('Technical');
    }
  };

  const handleDeleteSkill = (id: string) => {
    onSkillsChange(skills.filter(s => s.id !== id));
  };

  const groupedSkills = SKILL_CATEGORIES.reduce((acc, cat) => {
    acc[cat] = skills.filter(s => s.category === cat);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <div className="space-y-5">
      <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Skill Name</label>
          <input
            type="text"
            value={skillName}
            onChange={(e) => setSkillName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
            placeholder="e.g., React, Python, Leadership"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            {SKILL_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <button
          onClick={handleAddSkill}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Skill
        </button>
      </div>

      <div className="space-y-4">
        {Object.entries(groupedSkills).map(([cat, catSkills]) => (
          catSkills.length > 0 && (
            <div key={cat}>
              <h3 className="text-sm font-semibold text-slate-700 mb-3 text-blue-600">{cat}</h3>
              <div className="flex flex-wrap gap-2">
                {catSkills.map(skill => (
                  <div
                    key={skill.id}
                    className="inline-flex items-center gap-2 px-3 py-2 bg-blue-50 border border-blue-200 rounded-full hover:shadow-md transition-all"
                  >
                    <span className="text-sm font-medium text-slate-700">{skill.name}</span>
                    <button
                      onClick={() => handleDeleteSkill(skill.id)}
                      className="text-red-600 hover:text-red-700 transition-all"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  );
}