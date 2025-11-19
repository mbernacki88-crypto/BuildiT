import React from 'react';
import { ArrowLeft, Clock, Wrench, Package, CheckCircle } from 'lucide-react';

export function GeneratedProject({ project, onBack }) {
  if (!project) return null;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <button onClick={onBack} className="text-gray-500 hover:text-gray-700 mb-6 flex items-center">
        <ArrowLeft size={20} className="mr-2" /> Back to Dashboard
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{project.title}</h1>
            <p className="text-xl text-gray-600">{project.description}</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
              <span className="flex items-center bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-medium">
                {project.difficulty}
              </span>
              <span className="flex items-center">
                <Clock size={16} className="mr-1" /> {project.timeEstimate}
              </span>
            </div>
          </div>

          {/* Videos */}
          {project.videos && project.videos.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">Helpful Videos</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.videos.map(video => (
                  <a 
                    key={video.id} 
                    href={video.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group block relative rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                  >
                    <img src={video.thumbnail} alt={video.title} className="w-full h-48 object-cover" />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all flex items-center justify-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all">
                        <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-emerald-600 border-b-8 border-b-transparent ml-1"></div>
                      </div>
                    </div>
                    <div className="p-3 bg-white">
                      <h3 className="font-medium text-gray-900 line-clamp-2 group-hover:text-emerald-600 transition-colors">{video.title}</h3>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Steps */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Instructions</h2>
            <div className="space-y-6">
              {project.steps.map((step, index) => (
                <div key={step.id} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1 pt-1">
                    <p className="text-gray-800 text-lg leading-relaxed">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="flex items-center text-lg font-bold text-gray-900 mb-4">
              <Wrench size={20} className="mr-2 text-emerald-600" /> Tools Needed
            </h3>
            <ul className="space-y-3">
              {project.tools.map(tool => (
                <li key={tool.id} className="flex items-start text-gray-700">
                  <CheckCircle size={18} className="mr-2 text-gray-300 mt-0.5" />
                  {tool.name}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="flex items-center text-lg font-bold text-gray-900 mb-4">
              <Package size={20} className="mr-2 text-emerald-600" /> Materials
            </h3>
            <ul className="space-y-3">
              {project.materials.map(material => (
                <li key={material.id} className="flex items-start text-gray-700">
                  <CheckCircle size={18} className="mr-2 text-gray-300 mt-0.5" />
                  {material.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
