import React, { useState } from 'react';
import { ArrowLeft, CheckSquare, Square, Clock, Wrench, Package } from 'lucide-react';

export function ProjectDetail({ project, onBack }) {
  const [checkedItems, setCheckedItems] = useState({});

  const toggleItem = (id) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="container">
      <button 
        onClick={onBack}
        className="btn"
        style={{ color: 'var(--text-secondary)', paddingLeft: 0, marginBottom: '1rem' }}
      >
        <ArrowLeft size={20} /> Back to Projects
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
        {/* Main Content */}
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{project.title}</h1>
          <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={18} /> {project.timeEstimate}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-primary)' }}></span>
              {project.difficulty}
            </span>
          </div>

          {/* Video Player */}
          <div style={{ aspectRatio: '16/9', background: '#000', borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '2rem', boxShadow: 'var(--shadow-lg)' }}>
            <iframe 
              width="100%" 
              height="100%" 
              src={project.videoUrl} 
              title={project.title} 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>

          {/* Steps */}
          <h2 style={{ marginBottom: '1.5rem' }}>Instructions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {project.steps.map((step, index) => (
              <div key={step.id} className="card" style={{ display: 'flex', gap: '1.5rem', padding: '1.5rem' }}>
                <div style={{ flexShrink: 0, width: '40px', height: '40px', background: 'var(--bg-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--accent-primary)', border: '1px solid var(--border-color)' }}>
                  {index + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>{step.text}</p>
                  {step.image && (
                    <img 
                      src={step.image} 
                      alt={`Step ${index + 1}`} 
                      style={{ width: '100%', borderRadius: 'var(--radius-md)', maxHeight: '300px', objectFit: 'cover' }} 
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="card" style={{ position: 'sticky', top: '2rem' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <Wrench size={20} className="text-accent" /> Tools Needed
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              {project.tools.map(tool => (
                <li 
                  key={tool.id} 
                  onClick={() => toggleItem(tool.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', opacity: checkedItems[tool.id] ? 0.5 : 1 }}
                >
                  {checkedItems[tool.id] ? 
                    <CheckSquare size={20} className="text-accent" /> : 
                    <Square size={20} style={{ color: 'var(--text-secondary)' }} />
                  }
                  <span style={{ textDecoration: checkedItems[tool.id] ? 'line-through' : 'none' }}>{tool.name}</span>
                </li>
              ))}
            </ul>

            <div style={{ width: '100%', height: '1px', background: 'var(--border-color)', marginBottom: '2rem' }}></div>

            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <Package size={20} className="text-accent" /> Materials
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {project.materials.map(material => (
                <li 
                  key={material.id} 
                  onClick={() => toggleItem(material.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', opacity: checkedItems[material.id] ? 0.5 : 1 }}
                >
                  {checkedItems[material.id] ? 
                    <CheckSquare size={20} className="text-accent" /> : 
                    <Square size={20} style={{ color: 'var(--text-secondary)' }} />
                  }
                  <span style={{ textDecoration: checkedItems[material.id] ? 'line-through' : 'none' }}>{material.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
