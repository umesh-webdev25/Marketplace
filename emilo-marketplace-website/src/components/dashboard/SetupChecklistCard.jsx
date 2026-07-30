import { useState, useEffect } from 'react';
import { setupTasks } from '../../data/setupChecklist';
import { ChevronRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export const SetupChecklistCard = () => {
  const [completedTasks, setCompletedTasks] = useState(() => {
    const saved = localStorage.getItem('setupChecklistProgress');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('setupChecklistProgress', JSON.stringify(completedTasks));
  }, [completedTasks]);

  const toggleTask = (taskId) => {
    setCompletedTasks(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  const completedCount = Object.values(completedTasks).filter(Boolean).length;
  const totalCount = setupTasks.length;
  const progressPercentage = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8 mb-6">
      <h2 className="text-xl font-bold text-gray-900 mb-2">Step 2: Complete your marketplace setup</h2>
      <p className="text-gray-500 mb-6">
        Follow the steps below to configure your marketplace settings.
      </p>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="font-medium text-gray-700">Setup progress</span>
          <span className="font-bold text-brand-primary">{completedCount} of {totalCount} completed</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-brand-primary h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Checklist */}
      <div className="space-y-3 mb-8">
        {setupTasks.map(task => {
          const isCompleted = completedTasks[task.id];
          return (
            <button
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className="flex items-center gap-3 w-full text-left group"
            >
              <div 
                className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                  isCompleted 
                    ? 'bg-brand-primary border-brand-primary' 
                    : 'bg-white border-gray-300 group-hover:border-brand-primary'
                }`}
              >
                {isCompleted && <Check className="w-3.5 h-3.5 text-white" />}
              </div>
              <span className={`text-base transition-colors ${
                isCompleted ? 'text-gray-400 line-through' : 'text-gray-700 group-hover:text-gray-900'
              }`}>
                {task.title}
              </span>
            </button>
          );
        })}
      </div>

      <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center gap-6">
        <Link to="#" className="flex items-center gap-1 text-sm font-medium text-brand-primary hover:text-brand-dark transition-colors group">
          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-brand-primary transition-colors" />
          Watch videos
        </Link>
        <Link to="#" className="flex items-center gap-1 text-sm font-medium text-brand-primary hover:text-brand-dark transition-colors group">
          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-brand-primary transition-colors" />
          Take a tutorial
        </Link>
        <Link to="#" className="flex items-center gap-1 text-sm font-medium text-brand-primary hover:text-brand-dark transition-colors group">
          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-brand-primary transition-colors" />
          Book a call
        </Link>
      </div>
    </div>
  );
};
