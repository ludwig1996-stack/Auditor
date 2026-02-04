import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import { Shield, Database, Github, CheckCircle, XCircle } from 'lucide-react';

function App() {
  const [status, setStatus] = useState<'loading' | 'connected' | 'error'>('loading');

  useEffect(() => {
    async function checkConnection() {
      try {
        const { error } = await supabase.from('profiles').select('count', { count: 'exact', head: true });
        if (error && error.code !== 'PGRST116') { // Ignore "no rows" errors
          console.error('Supabase error:', error);
          setStatus('error');
        } else {
          setStatus('connected');
        }
      } catch (err) {
        console.error('Connection failed:', err);
        setStatus('error');
      }
    }

    checkConnection();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col items-center justify-center p-6 font-sans">
      <div className="max-w-2xl w-full bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
        {/* Ambient background glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/10 blur-[100px] rounded-full group-hover:bg-blue-500/20 transition-all duration-700"></div>
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/10 blur-[100px] rounded-full group-hover:bg-purple-500/20 transition-all duration-700"></div>

        <div className="relative space-y-8">
          <div className="flex items-center justify-between pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-500/10 rounded-2xl">
                <Shield className="w-8 h-8 text-blue-400" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Auditor
                </h1>
                <p className="text-slate-400 text-sm">Professional Security & Management Stack</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 bg-slate-800/30 border border-slate-700/50 rounded-2xl flex items-center gap-4 hover:border-blue-500/30 transition-colors">
              <div className="p-2 bg-slate-700/50 rounded-lg">
                <Github className="w-5 h-5 text-slate-300" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">GitHub</p>
                <p className="text-sm font-semibold text-slate-200">Repository Active</p>
              </div>
              <CheckCircle className="w-5 h-5 text-emerald-500 ml-auto" />
            </div>

            <div className="p-5 bg-slate-800/30 border border-slate-700/50 rounded-2xl flex items-center gap-4 hover:border-purple-500/30 transition-colors">
              <div className="p-2 bg-slate-700/50 rounded-lg">
                <Database className="w-5 h-5 text-slate-300" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Supabase</p>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-slate-200">
                    {status === 'loading' ? 'Checking...' : status === 'connected' ? 'Live System' : 'Config Required'}
                  </p>
                </div>
              </div>
              {status === 'connected' ? (
                <CheckCircle className="w-5 h-5 text-emerald-400 ml-auto" />
              ) : status === 'error' ? (
                <XCircle className="w-5 h-5 text-rose-400 ml-auto" />
              ) : (
                <div className="w-5 h-5 rounded-full border-2 border-slate-700 border-t-slate-400 animate-spin ml-auto"></div>
              )}
            </div>
          </div>

          <div className="p-6 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
            <h2 className="text-lg font-semibold mb-2 text-blue-300">Ready for development</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your auditor environment is fully synchronized. Build your advanced security auditor,
              automated management system or professional toolset with a high-performance framework.
            </p>
            <div className="mt-4 flex gap-3">
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-medium transition-all shadow-lg shadow-blue-500/20 active:scale-95">
                Start Coding
              </button>
              <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm font-medium transition-all active:scale-95">
                View Schema
              </button>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-8 text-slate-600 text-xs tracking-widest uppercase">
        Built with Antigravity AI Engine
      </p>
    </div>
  );
}

export default App;
