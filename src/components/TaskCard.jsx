import { useState } from 'react';
import { Trash2, Edit, Check, X, AlertCircle, Clock } from 'lucide-react';

function TaskCard({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDescription, setEditedDescription] = useState(task.description || '');
  const [editedPriority, setEditedPriority] = useState(task.priority || 'MEDIUM');

  const priorityColors = {
    HIGH: 'border-red-500 bg-red-500/10',
    MEDIUM: 'border-yellow-500 bg-yellow-500/10',
    LOW: 'border-green-500 bg-green-500/10',
  };

  const priorityIcons = {
    HIGH: <AlertCircle className="w-4 h-4 text-red-400" />,
    MEDIUM: <Clock className="w-4 h-4 text-yellow-400" />,
    LOW: <Check className="w-4 h-4 text-green-400" />,
  };

  const handleSave = () => {
    onUpdate(task.id, {
      title: editedTitle,
      description: editedDescription,
      priority: editedPriority,
    });
    setIsEditing(false);
  };

  const handleToggleStatus = () => {
    const newStatus = task.status === 'TODO' ? 'DONE' : 'TODO';
    onUpdate(task.id, { status: newStatus });
  };

  return (
    <div className={`group relative bg-slate-900/50 backdrop-blur-sm border ${priorityColors[task.priority]} rounded-xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-500/50`}>
      <div className="absolute top-4 right-4 flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
        {!isEditing && (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 bg-slate-800 hover:bg-indigo-600 text-slate-400 hover:text-white rounded-lg transition"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to delete this task?')) {
                  onDelete(task.id);
                }
              }}
              className="p-2 bg-slate-800 hover:bg-red-600 text-slate-400 hover:text-white rounded-lg transition"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {isEditing ? (
        <div className="space-y-4">
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
          <textarea
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-600 resize-none"
            rows="3"
          />
          <select
            value={editedPriority}
            onChange={(e) => setEditedPriority(e.target.value)}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
          >
            <option value="HIGH">High Priority</option>
            <option value="MEDIUM">Medium Priority</option>
            <option value="LOW">Low Priority</option>
          </select>
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition"
            >
              <Check className="w-4 h-4" />
              <span>Save</span>
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setEditedTitle(task.title);
                setEditedDescription(task.description || '');
                setEditedPriority(task.priority || 'MEDIUM');
              }}
              className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition"
            >
              <X className="w-4 h-4" />
              <span>Cancel</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-start space-x-3 mb-4">
            <button
              onClick={handleToggleStatus}
              className={`mt-1 flex-shrink-0 w-5 h-5 rounded border-2 ${
                task.status === 'DONE'
                  ? 'bg-indigo-600 border-indigo-600'
                  : 'border-slate-600 hover:border-indigo-600'
              } flex items-center justify-center transition`}
            >
              {task.status === 'DONE' && <Check className="w-3 h-3 text-white" />}
            </button>
            <div className="flex-1">
              <h3 className={`text-lg font-semibold ${task.status === 'DONE' ? 'text-slate-500 line-through' : 'text-white'}`}>
                {task.title}
              </h3>
            </div>
          </div>

          {task.description && (
            <p className={`text-sm mb-4 ${task.status === 'DONE' ? 'text-slate-600' : 'text-slate-400'}`}>
              {task.description}
            </p>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {priorityIcons[task.priority]}
              <span className="text-xs font-medium text-slate-400 uppercase">
                {task.priority}
              </span>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              task.status === 'DONE'
                ? 'bg-green-500/20 text-green-400'
                : 'bg-blue-500/20 text-blue-400'
            }`}>
              {task.status}
            </span>
          </div>
        </>
      )}
    </div>
  );
}

export default TaskCard;
