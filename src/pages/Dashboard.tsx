import { useState, useEffect } from 'react';
import { Plus, Loader2, ClipboardList } from 'lucide-react';
import Layout from '../components/Layout';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import { useToast } from '../contexts/ToastContext';
import apiClient from '../api/axios';

function TaskSkeleton() {
  return (
    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 animate-pulse">
      <div className="flex items-start space-x-3 mb-4">
        <div className="w-5 h-5 bg-slate-700 rounded"></div>
        <div className="flex-1">
          <div className="h-6 bg-slate-700 rounded w-3/4 mb-2"></div>
        </div>
      </div>
      <div className="h-4 bg-slate-700 rounded w-full mb-2"></div>
      <div className="h-4 bg-slate-700 rounded w-2/3 mb-4"></div>
      <div className="flex items-center justify-between">
        <div className="h-4 bg-slate-700 rounded w-20"></div>
        <div className="h-6 bg-slate-700 rounded w-16"></div>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20">
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-full p-8 mb-6">
        <ClipboardList className="w-20 h-20 text-slate-600" />
      </div>
      <h3 className="text-2xl font-bold text-white mb-2">No Tasks Found</h3>
      <p className="text-slate-400 text-center max-w-md mb-6">
        You haven't created any tasks yet. Click the "New Task" button to create your first task and start managing your work efficiently.
      </p>
    </div>
  );
}

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showToast } = useToast();

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/tasks');
      setTasks(response.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to fetch tasks', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateTask = async (taskData) => {
    try {
      const response = await apiClient.post('/tasks', taskData);
      setTasks([response.data, ...tasks]);
      setIsModalOpen(false);
      showToast('Task created successfully!', 'success');
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to create task', 'error');
    }
  };

  const handleUpdateTask = async (taskId, updates) => {
    try {
      const response = await apiClient.patch(`/tasks/${taskId}`, updates);
      setTasks(tasks.map((task) => (task.id === taskId ? response.data : task)));
      showToast('Task updated successfully!', 'success');
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to update task', 'error');
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await apiClient.delete(`/tasks/${taskId}`);
      setTasks(tasks.filter((task) => task.id !== taskId));
      showToast('Task deleted successfully!', 'success');
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to delete task', 'error');
    }
  };

  return (
    <Layout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">My Tasks</h2>
          <p className="text-slate-400">
            {loading ? 'Loading...' : `${tasks.length} task${tasks.length !== 1 ? 's' : ''} in total`}
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg transition shadow-lg shadow-indigo-600/30"
        >
          <Plus className="w-5 h-5" />
          <span>New Task</span>
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <TaskSkeleton key={i} />
          ))}
        </div>
      ) : tasks.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </div>
      )}

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateTask}
      />
    </Layout>
  );
}

export default Dashboard;
