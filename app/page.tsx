'use client';
import { useState } from 'react';
import VideoUpload from './components/VideoUpload';
import CombinationsGrid from './components/CombinationsGrid';
import { VideoClip, VideoCombination } from '../types';
import { Zap, Cloud, Video, Sparkles } from 'lucide-react';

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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="p-2 bg-blue-500 rounded-lg">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                SequencePro
              </h1>
            </div>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Automatically generate every possible video combination from your Hooks, Leads, and Bodies
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12 max-w-2xl mx-auto">
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">{hooks.length}</div>
                <div className="text-blue-300 text-sm">Hooks</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">{leads.length}</div>
                <div className="text-green-300 text-sm">Leads</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">{bodies.length}</div>
                <div className="text-purple-300 text-sm">Bodies</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
                <div className="text-2xl font-bold text-white">{totalCombinations}</div>
                <div className="text-yellow-300 text-sm">Combinations</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-white/10 backdrop-blur-lg rounded-xl p-1 mb-8 max-w-md mx-auto">
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex-1 py-3 px-4 rounded-lg transition-all ${
              activeTab === 'upload'
                ? 'bg-white text-slate-900 shadow-lg'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Video className="h-4 w-4 inline mr-2" />
            Upload Videos
          </button>
          <button
            onClick={() => setActiveTab('combinations')}
            disabled={combinations.length === 0}
            className={`flex-1 py-3 px-4 rounded-lg transition-all ${
              activeTab === 'combinations'
                ? 'bg-white text-slate-900 shadow-lg'
                : combinations.length === 0
                ? 'text-gray-500 cursor-not-allowed'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Sparkles className="h-4 w-4 inline mr-2" />
            Combinations ({combinations.length})
          </button>
        </div>

        {activeTab === 'upload' && (
          <>
            {/* Upload Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <VideoUpload
                title="Hooks"
                type="hook"
                clips={hooks}
                setClips={setHooks}
                color="bg-blue-500/10"
                borderColor="border-blue-500/30"
                icon={<Zap className="h-5 w-5" />}
              />
              <VideoUpload
                title="Leads"
                type="lead"
                clips={leads}
                setClips={setLeads}
                color="bg-green-500/10"
                borderColor="border-green-500/30"
                icon={<Sparkles className="h-5 w-5" />}
              />
              <VideoUpload
                title="Bodies"
                type="body"
                clips={bodies}
                setClips={setBodies}
                color="bg-purple-500/10"
                borderColor="border-purple-500/30"
                icon={<Video className="h-5 w-5" />}
              />
            </div>

            {/* Generate Button */}
            <div className="text-center">
              <button
                onClick={generateCombinations}
                disabled={totalCombinations === 0}
                className={`relative px-12 py-4 text-lg font-semibold rounded-xl transition-all transform hover:scale-105 ${
                  totalCombinations > 0
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40'
                    : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Sparkles className="h-5 w-5 inline mr-2" />
                Generate {totalCombinations} Combinations
                {totalCombinations > 0 && (
                  <div className="absolute -top-2 -right-2 bg-yellow-400 text-slate-900 text-xs px-2 py-1 rounded-full animate-pulse">
                    {hooks.length} × {leads.length} × {bodies.length}
                  </div>
                )}
              </button>
              
              {totalCombinations > 0 && (
                <p className="mt-4 text-gray-400 text-sm">
                  Ready to create {totalCombinations} unique video sequences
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