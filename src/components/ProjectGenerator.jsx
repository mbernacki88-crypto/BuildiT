import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Loader2, ArrowLeft } from 'lucide-react';

export function ProjectGenerator({ onProjectGenerated, onCancel }) {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    intent: 'build',
    object: '',
    skillLevel: 'Beginner',
    modifiers: '',
    constraints: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Call Backend API
      const response = await fetch('http://localhost:3001/projects/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error('Failed to generate project');
      
      const projectData = await response.json();

      // 2. Save to Firestore
      const docRef = await addDoc(collection(db, 'projects'), {
        ...projectData,
        userId: currentUser.uid,
        createdAt: serverTimestamp(),
        originalPrompt: formData
      });

      // 3. Notify Parent
      onProjectGenerated({ id: docRef.id, ...projectData });

    } catch (error) {
      console.error('Error:', error);
      alert('Failed to generate project. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-sm border border-gray-200 my-8">
      <button onClick={onCancel} className="text-gray-500 hover:text-gray-700 mb-6 flex items-center">
        <ArrowLeft size={20} className="mr-2" /> Back to Dashboard
      </button>

      <h2 className="text-2xl font-bold mb-6 text-gray-900">Create New Project</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="label">I want to...</label>
            <select 
              className="input"
              value={formData.intent}
              onChange={e => setFormData({...formData, intent: e.target.value})}
            >
              <option value="build">Build</option>
              <option value="repair">Repair</option>
              <option value="modify">Modify</option>
              <option value="restore">Restore</option>
            </select>
          </div>
          
          <div>
            <label className="label">Object (e.g., "Coffee Table")</label>
            <input 
              type="text" 
              className="input"
              value={formData.object}
              onChange={e => setFormData({...formData, object: e.target.value})}
              required
              placeholder="What are you working on?"
            />
          </div>
        </div>

        <div>
          <label className="label">Skill Level</label>
          <div className="flex gap-4">
            {['Beginner', 'Intermediate', 'Advanced'].map(level => (
              <label key={level} className="flex items-center cursor-pointer">
                <input 
                  type="radio" 
                  name="skillLevel"
                  value={level}
                  checked={formData.skillLevel === level}
                  onChange={e => setFormData({...formData, skillLevel: e.target.value})}
                  className="text-emerald-600 focus:ring-emerald-500"
                />
                <span className="ml-2 text-gray-700">{level}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="label">Modifiers (Optional)</label>
          <input 
            type="text" 
            className="input"
            value={formData.modifiers}
            onChange={e => setFormData({...formData, modifiers: e.target.value})}
            placeholder="e.g., 'Modern style', 'Rustic finish', 'Using reclaimed wood'"
          />
        </div>

        <div>
          <label className="label">Constraints (Optional)</label>
          <input 
            type="text" 
            className="input"
            value={formData.constraints}
            onChange={e => setFormData({...formData, constraints: e.target.value})}
            placeholder="e.g., 'Under $50', 'No power tools', 'Completed in 1 hour'"
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="btn btn-primary w-full py-3 text-lg"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin mr-2" /> Generating Plan...
            </>
          ) : (
            'Generate Project Plan'
          )}
        </button>
      </form>
    </div>
  );
}
