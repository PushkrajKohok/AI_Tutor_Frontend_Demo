import React, { useState } from 'react';
import { Subject } from '../types';

interface SubjectSelectorProps {
  currentSubject: string;
  subjects: Subject[];
  onSubjectChange: (subject: string) => void;
}

const SubjectSelector: React.FC<SubjectSelectorProps> = ({
  currentSubject,
  subjects,
  onSubjectChange
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedSubject = subjects.find(subject => subject.id === currentSubject);

  const handleSubjectSelect = (subjectId: string) => {
    onSubjectChange(subjectId);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
      >
        <div className="flex items-center">
          <span className="mr-3 text-lg">📚</span>
          <span className="font-medium">{selectedSubject?.name || 'Select Subject'}</span>
        </div>
        <span className={`text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl">
          <div className="py-2 max-h-64 overflow-y-auto">
            {subjects.map((subject) => (
              <button
                key={subject.id}
                onClick={() => handleSubjectSelect(subject.id)}
                className={`w-full text-left px-4 py-3 text-sm hover:bg-gray-50 focus:outline-none focus:bg-gray-50 transition-colors duration-200 ${
                  currentSubject === subject.id ? 'bg-primary-50 text-primary-700' : 'text-gray-700'
                }`}
              >
                <div className="flex items-center">
                  <span className="mr-3 text-lg">📚</span>
                  <div className="flex-1">
                    <span className="font-medium">{subject.name}</span>
                    <div className="text-xs text-gray-500 mt-1">
                      {subject.topics.length} topics available
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Overlay to close dropdown when clicking outside */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default SubjectSelector;
