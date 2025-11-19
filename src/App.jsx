import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AuthForms } from './components/AuthForms';
import { Dashboard } from './components/Dashboard';
import { ProjectGenerator } from './components/ProjectGenerator';
import { GeneratedProject } from './components/GeneratedProject';
import { LogOut } from 'lucide-react';

function AppContent() {
  const { currentUser, logout } = useAuth();
  const [view, setView] = useState('dashboard'); // dashboard, generator, project
  const [selectedProject, setSelectedProject] = useState(null);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <h1 className="text-center text-4xl font-extrabold text-emerald-600 mb-2">
            DIY Assistant
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Your AI-powered guide to building and fixing.
          </p>
        </div>
        <AuthForms />
      </div>
    );
  }

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => setView('dashboard')}>
              <h1 className="text-2xl font-bold text-emerald-600">DIY Assistant</h1>
            </div>
            <div className="flex items-center">
              <span className="text-gray-700 mr-4 hidden sm:block">{currentUser.email}</span>
              <button 
                onClick={handleLogout}
                className="text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100"
                title="Log Out"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {view === 'dashboard' && (
          <Dashboard 
            onNewProject={() => setView('generator')}
            onViewProject={(project) => {
              setSelectedProject(project);
              setView('project');
            }}
          />
        )}

        {view === 'generator' && (
          <ProjectGenerator 
            onProjectGenerated={(project) => {
              setSelectedProject(project);
              setView('project');
            }}
            onCancel={() => setView('dashboard')}
          />
        )}

        {view === 'project' && (
          <GeneratedProject 
            project={selectedProject}
            onBack={() => setView('dashboard')}
          />
        )}
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
