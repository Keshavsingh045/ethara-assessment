import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Briefcase, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [projectsRes, tasksRes] = await Promise.all([
          axios.get('/api/projects'),
          axios.get('/api/tasks')
        ]);

        const tasks = tasksRes.data;
        
        setStats({
          totalProjects: projectsRes.data.length,
          totalTasks: tasks.length,
          completedTasks: tasks.filter(t => t.status === 'Completed').length,
          pendingTasks: tasks.filter(t => t.status !== 'Completed').length,
        });
      } catch (err) {
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <div className="loader-container"><div className="spinner"></div></div>;
  if (error) return <div className="alert error">{error}</div>;

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Welcome back, {user?.name.split(' ')[0]}!</h1>
        <p>Here is what's happening with your projects today.</p>
      </div>

      <div className="stats-grid">
        {user?.role === 'admin' && (
          <div className="stat-card">
            <div className="stat-icon bg-blue"><Briefcase size={24} /></div>
            <div className="stat-details">
              <h3>Total Projects</h3>
              <h2>{stats.totalProjects}</h2>
            </div>
          </div>
        )}
        
        <div className="stat-card">
          <div className="stat-icon bg-purple"><CheckCircle size={24} /></div>
          <div className="stat-details">
            <h3>Total Tasks</h3>
            <h2>{stats.totalTasks}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon bg-green"><CheckCircle size={24} /></div>
          <div className="stat-details">
            <h3>Completed Tasks</h3>
            <h2>{stats.completedTasks}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon bg-orange"><Clock size={24} /></div>
          <div className="stat-details">
            <h3>Pending Tasks</h3>
            <h2>{stats.pendingTasks}</h2>
          </div>
        </div>
      </div>
      
      {/* Additional realistic UI section */}
      <div className="dashboard-content">
         <div className="card full-width">
           <div className="card-header">
             <h3>Recent Activity</h3>
           </div>
           <div className="card-body empty-state">
              <AlertCircle size={48} className="text-muted" />
              <p>Activity feed will appear here as you work.</p>
           </div>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
