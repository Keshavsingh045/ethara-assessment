import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, MoreVertical, FolderKanban } from 'lucide-react';

const Projects = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Modal state for Admin
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/projects');
      setProjects(data);
    } catch (err) {
      setError('Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreateProject = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await axios.post('/api/projects', formData);
      setIsModalOpen(false);
      setFormData({ name: '', description: '' });
      fetchProjects(); // refresh list
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating project');
    }
  };

  if (loading) return <div className="loader-container"><div className="spinner"></div></div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Projects</h1>
          <p>Manage and monitor all active initiatives.</p>
        </div>
        {user?.role === 'admin' && (
          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} /> New Project
          </button>
        )}
      </div>

      {error && <div className="alert error">{error}</div>}

      {projects.length === 0 ? (
        <div className="empty-state">
          <FolderKanban size={48} className="text-muted" />
          <h3>No Projects Found</h3>
          <p>There are currently no active projects available.</p>
        </div>
      ) : (
        <div className="grid-cards">
          {projects.map((project) => (
            <div key={project._id} className="card project-card">
              <div className="card-header">
                <h3>{project.name}</h3>
                <span className={`status-badge ${project.status.toLowerCase()}`}>
                  {project.status}
                </span>
              </div>
              <p className="card-desc">{project.description}</p>
              <div className="card-footer">
                <span className="text-muted text-sm">
                  Created by: {project.createdBy?.name || 'Unknown'}
                </span>
                <button className="btn-icon"><MoreVertical size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Admin Create Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Create New Project</h2>
            <form onSubmit={handleCreateProject}>
              <div className="form-group">
                <label>Project Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  required 
                  rows="3"
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
