import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { CheckSquare, Clock, Calendar, FolderKanban } from 'lucide-react';

const Tasks = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/tasks');
      setTasks(data);
    } catch (err) {
      setError('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleStatusChange = async (taskId, newStatus) => {
    setError('');
    try {
      await axios.put(`/api/tasks/${taskId}`, { status: newStatus });
      fetchTasks(); // Refresh to ensure sync
    } catch (err) {
      setError(err.response?.data?.message || 'Error updating task status');
    }
  };

  if (loading) return <div className="loader-container"><div className="spinner"></div></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>{user?.role === 'admin' ? 'All Tasks' : 'My Tasks'}</h1>
          <p>Track your ongoing work and deadlines.</p>
        </div>
      </div>

      {error && <div className="alert error">{error}</div>}

      {tasks.length === 0 ? (
        <div className="empty-state">
          <CheckSquare size={48} className="text-muted" />
          <h3>All Caught Up!</h3>
          <p>You have no tasks assigned to you right now.</p>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <div key={task._id} className="task-item card">
              <div className="task-info">
                <h3>{task.title}</h3>
                <p className="text-muted text-sm">{task.description}</p>
                <div className="task-meta">
                  <span className={`priority-badge ${task.priority.toLowerCase()}`}>
                    {task.priority} Priority
                  </span>
                  <span className="task-project">
                    <FolderKanban size={14} /> {task.project?.name}
                  </span>
                  <span className="task-date">
                    <Calendar size={14} /> {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
              
              <div className="task-actions">
                <select 
                  value={task.status} 
                  onChange={(e) => handleStatusChange(task._id, e.target.value)}
                  className={`status-select ${task.status.replace(' ', '-').toLowerCase()}`}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Tasks;
