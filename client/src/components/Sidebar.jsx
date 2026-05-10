import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, FolderKanban, CheckSquare, LogOut, ShieldAlert } from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="11" />
            <path d="M12 4.5 C 10 8 10 11 12 13.5 C 14 11 14 8 12 4.5 Z" />
            <path d="M6.5 7.5 C 7.5 10.5 9 12.5 12 13.5 C 9.5 11 8.5 8.5 6.5 7.5 Z" />
            <path d="M17.5 7.5 C 16.5 10.5 15 12.5 12 13.5 C 14.5 11 15.5 8.5 17.5 7.5 Z" />
            <path d="M4.5 13.5 C 7 14.5 9.5 14.5 12 13.5 C 9 12.5 6.5 12 4.5 13.5 Z" />
            <path d="M19.5 13.5 C 17 14.5 14.5 14.5 12 13.5 C 15 12.5 17.5 12 19.5 13.5 Z" />
            <path d="M10 14.5 L 14 18" />
            <path d="M14 14.5 L 10 18" />
            <path d="M12 17.5 C 11 19 11 20 12 21 C 13 20 13 19 12 17.5 Z" />
            <circle cx="9.5" cy="18.5" r="0.5" fill="currentColor" stroke="none" />
            <circle cx="14.5" cy="18.5" r="0.5" fill="currentColor" stroke="none" />
          </svg>
          Ethara.AI
        </div>
      </div>
      
      <div className="user-info">
        <div className="avatar">{user?.name?.charAt(0).toUpperCase()}</div>
        <div className="details">
          <h4>{user?.name}</h4>
          <span className={`badge ${user?.role === 'admin' ? 'badge-admin' : 'badge-user'}`}>
            {user?.role === 'admin' ? <ShieldAlert size={12} /> : null} {user?.role}
          </span>
        </div>
      </div>

      <nav className="nav-menu">
        <Link to="/" className="nav-link">
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </Link>
        <Link to="/projects" className="nav-link">
          <FolderKanban size={18} />
          <span>Projects</span>
        </Link>
        <Link to="/tasks" className="nav-link">
          <CheckSquare size={18} />
          <span>My Tasks</span>
        </Link>
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="btn-logout">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
