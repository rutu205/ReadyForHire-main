import { Link, useLocation } from 'react-router-dom';
import { Briefcase } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Briefcase className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Ready For Hire</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            <NavLink to="/" active={isActive('/')}>Home</NavLink>
            <NavLink to="/quiz" active={isActive('/quiz')}>Personality Quiz</NavLink>
            <NavLink to="/resume" active={isActive('/resume')}>Resume Upload</NavLink>
            <NavLink to="/hr-questions" active={isActive('/hr-questions')}>HR Questions</NavLink>
            <NavLink to="/voice" active={isActive('/voice')}>Voice Assessment</NavLink>
            <NavLink to="/essay" active={isActive('/essay')}>Essay Writing</NavLink>
            <NavLink to="/dashboard" active={isActive('/dashboard')}>Dashboard</NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ to, active, children }: { to: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
        active
          ? 'bg-blue-50 text-blue-700'
          : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
      }`}
    >
      {children}
    </Link>
  );
}
