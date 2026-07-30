import { useState } from 'react';
import { CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const defaultTasks = [
  { id: 1, label: 'Add your first gift product', completed: true },
  { id: 2, label: 'Configure product categories', completed: true },
  { id: 3, label: 'Set delivery locations', completed: true },
  { id: 4, label: 'Connect payment method', completed: true },
  { id: 5, label: 'Add marketplace logo and branding', completed: true },
  { id: 6, label: 'Configure commission settings', completed: false },
  { id: 7, label: 'Invite your first seller', completed: false },
  { id: 8, label: 'Publish your marketplace', completed: false }
];

export const SetupChecklist = () => {
  const [tasks, setTasks] = useState(defaultTasks);

  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercent = (completedCount / tasks.length) * 100;

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="bg-white rounded-2xl border border-brand-purple/20 shadow-sm p-6 lg:p-8">
      <div className="flex flex-col lg:flex-row lg:items-start gap-8">
        
        {/* Left Side: Info */}
        <div className="lg:w-1/3">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Complete your marketplace setup</h2>
          <p className="text-sm text-gray-500 mb-6">
            Finish the steps below to prepare your gifting marketplace for customers.
          </p>
          
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-gray-700">{completedCount} of {tasks.length} completed</span>
            <span className="text-brand-primary font-bold">{Math.round(progressPercent)}%</span>
          </div>
          <div className="w-full bg-brand-light rounded-full h-2 mb-6 overflow-hidden">
            <motion.div 
              className="bg-brand-primary h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>

          <button className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-brand-primary text-white text-sm font-medium rounded-xl hover:bg-brand-primaryHover transition-colors">
            Continue Setup
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right Side: Checklist */}
        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {tasks.map((task) => (
            <div 
              key={task.id} 
              className="flex items-start gap-3 cursor-pointer group"
              onClick={() => toggleTask(task.id)}
            >
              <div className="mt-0.5">
                {task.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-brand-primary transition-transform group-hover:scale-110" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-300 group-hover:text-brand-primary transition-colors" />
                )}
              </div>
              <span className={`text-sm ${task.completed ? 'text-gray-400 line-through' : 'text-gray-700 group-hover:text-brand-dark'} transition-all`}>
                {task.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
