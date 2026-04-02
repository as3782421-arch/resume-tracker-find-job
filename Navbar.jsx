import { LogOut, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ isAuthenticated, setIsAuthenticated }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    navigate('/login');
  };

  return (
    <nav className="glass-panel rounded-none border-t-0 border-l-0 border-r-0 border-b-slate-700/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2 text-primary">
          <FileText size={28} />
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
            AI Resume Analyzer
          </span>
        </div>
        {isAuthenticated && (
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-2 text-slate-300 hover:text-white transition-colors"
          >
            <span>Logout</span>
            <LogOut size={18} />
          </button>
        )}
      </div>
    </nav>
  );
}
