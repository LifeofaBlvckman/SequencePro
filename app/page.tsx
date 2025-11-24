'use client';
import { useState } from 'react';
import VideoUpload from './components/VideoUpload';
import CombinationsGrid from './components/CombinationsGrid';
import { VideoClip, VideoCombination } from '../types';

export default function Home() {
  const [hooks, setHooks] = useState<VideoClip[]>([]);
  const [leads, setLeads] = useState<VideoClip[]>([]);
  const [bodies, setBodies] = useState<VideoClip[]>([]);
  const [combinations, setCombinations] = useState<VideoCombination[]>([]);
  const [activeTab, setActiveTab] = useState<'upload' | 'combinations'>('upload');

  const generateCombinations = () => {
    const newCombinations: VideoCombination[] = [];
    
    hooks.forEach(hook => {
      leads.forEach(lead => {
        bodies.forEach(body => {
          newCombinations.push({
            id: `${hook.id}-${lead.id}-${body.id}`,
            hook,
            lead,
            body,
            sequence: [hook, lead, body]
          });
        });
      });
    });
    
    setCombinations(newCombinations);
    setActiveTab('combinations');
  };

  const totalCombinations = hooks.length * leads.length * bodies.length;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-light text-gray-900 mb-3">SequencePro</h1>
            <p className="text-gray-600 text-lg">
              Generate every possible video combination automatically
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-light text-gray-900">{hooks.length}</div>
              <div className="text-gray-500 text-sm mt-1">Hooks</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-light text-gray-900">{leads.length}</div>
              <div className="text-gray-500 text-sm mt-1">Leads</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-light text-gray-900">{bodies.length}</div>
              <div className="text-gray-500 text-sm mt-1">Bodies</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-light text-gray-900">{totalCombinations}</div>
              <div className="text-gray-500 text-sm mt-1">Combinations</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-12 max-w-md mx-auto">
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex-1 py-3 px-4 rounded-md transition-all text-sm font-medium ${
              activeTab === 'upload'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Upload Videos
          </button>
          <button
            onClick={() => setActiveTab('combinations')}
            disabled={combinations.length === 0}
            className={`flex-1 py-3 px-4 rounded-md transition-all text-sm font-medium ${
              activeTab === 'combinations'
                ? 'bg-white text-gray-900 shadow-sm'
                : combinations.length === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Combinations ({combinations.length})
          </button>
        </div>

        {activeTab === 'upload' && (
          <>
            {/* Upload Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              <VideoUpload
                title="Hooks"
                type="hook"
                clips={hooks}
                setClips={setHooks}
                color="bg-white"
                borderColor="border-gray-200"
              />
              <VideoUpload
                title="Leads"
                type="lead"
                clips={leads}
                setClips={setLeads}
                color="bg-white"
                borderColor="border-gray-200"
              />
              <VideoUpload
                title="Bodies"
                type="body"
                clips={bodies}
                setClips={setBodies}
                color="bg-white"
                borderColor="border-gray-200"
              />
            </div>

            {/* Generate Button */}
            <div className="text-center">
              <button
                onClick={generateCombinations}
                disabled={totalCombinations === 0}
                className={`px-12 py-4 text-base font-medium rounded-lg transition-all ${
                  totalCombinations > 0
                    ? 'bg-gray-900 text-white hover:bg-gray-800'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Generate {totalCombinations} Combinations
              </button>
              
              {totalCombinations > 0 && (
                <p className="mt-4 text-gray-500 text-sm">
                  {hooks.length} hooks × {leads.length} leads × {bodies.length} bodies = {totalCombinations} combinations
                </p>
              )}
            </div>
          </>
        )}

        {activeTab === 'combinations' && combinations.length > 0 && (
          <CombinationsGrid combinations={combinations} />
        )}
      </div>
    </div>
  );
}