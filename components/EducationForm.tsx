import React, { useState } from 'react';
import { Education } from '../types';
import { Plus, Trash2, Edit2 } from 'lucide-react';

interface EducationFormProps {
  education: Education[];
  onEducationChange: (education: Education[]) => void;
}

export default function EducationForm({
  education,
  onEducationChange
}: EducationFormProps) {
  const [formData, setFormData] = useState<Education>({
    school: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: ''
  });
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleAddEducation = () => {
    if (formData.school && formData.degree) {
      const newEducation = {
        ...formData,
        id: editingId || Date.now().toString()
      };

      if (editingId) {
        onEducationChange(
          education.map(e => e.id === editingId ? newEducation : e)
        );
        setEditingId(null);
      } else {
        onEducationChange([...education, newEducation]);
      }

      setFormData({
        school: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: ''
      });
    }
  };

  const handleEdit = (item: Education) => {
    setFormData(item);
    setEditingId(item.id || null);
  };

  const handleDelete = (id: string | undefined) => {
    if (id) {
      onEducationChange(education.filter(e => e.id !== id));
    }
  };

  return (
    <div className="space-y-5">
      <div className="space-y-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">School/University</label>
          <input
            type="text"
            value={formData.school}
            onChange={(e) => setFormData({ ...formData, school: e.target.value })}
            placeholder="e.g., Stanford University"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Degree</label>
            <input
              type="text"
              value={formData.degree}
              onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
              placeholder="e.g., Bachelor's"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Field of Study</label>
            <input
              type="text"
              value={formData.field}
              onChange={(e) => setFormData({ ...formData, field: e.target.value })}
              placeholder="e.g., Computer Science"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Start Date</label>
            <input
              type="month"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">End Date</label>
            <input
              type="month"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <button
          onClick={handleAddEducation}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          {editingId ? 'Update Education' : 'Add Education'}
        </button>
      </div>

      <div className="space-y-3">
        {education.map((item) => (
          <div key={item.id} className="p-4 border border-slate-200 rounded-lg hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold text-slate-900">{item.school}</h3>
                <p className="text-sm text-slate-600">{item.degree} in {item.field}</p>
                {item.startDate && (
                  <p className="text-xs text-slate-500 mt-1">
                    {item.startDate} {item.endDate ? `- ${item.endDate}` : '- Present'}
                  </p>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}