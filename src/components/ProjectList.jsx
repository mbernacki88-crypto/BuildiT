import React from 'react';
import { Clock, Hammer, ArrowRight } from 'lucide-react';
import { projects } from '../data';

export function ProjectList({ onSelectProject }) {
  return (
    <div className="container">
      <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          DIY Project Assistant
        </h1>
        <p className="text-secondary" style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
          Discover your next hands-on project. Detailed guides, interactive checklists, and pro tips.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div key={project.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ position: 'relative', marginBottom: '1.5rem', borderRadius: 'var(--radius-md)', overflow: 'hidden', aspectRatio: '16/9' }}>
              <img 
                src={project.thumbnail} 
                alt={project.title} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
              />
              <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(15, 23, 42, 0.8)', padding: '0.25rem 0.75rem', borderRadius: '2rem', fontSize: '0.875rem', fontWeight: '600', backdropFilter: 'blur(4px)' }}>
                {project.difficulty}
              </div>
            </div>

            <h3 style={{ marginBottom: '0.5rem' }}>{project.title}</h3>
            <p className="text-secondary" style={{ marginBottom: '1.5rem', flex: 1 }}>
              {project.description}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                <Clock size={16} />
                <span>{project.timeEstimate}</span>
              </div>
              
              <button 
                className="btn btn-primary" 
                onClick={() => onSelectProject(project)}
                style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
              >
                Start Project <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
