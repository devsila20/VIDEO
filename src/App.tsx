import React, { useState, useEffect } from 'react';
import { Search, Download, Play, Youtube, Loader2, Info, Moon, Sun, Github, Instagram, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface VideoResult {
  videoId: string;
  url: string;
  title: string;
  description: string;
  image: string;
  thumbnail: string;
  seconds: number;
  timestamp: string;
  duration: {
    seconds: number;
    timestamp: string;
  };
  views: number;
  genre: string;
  author: {
    name: string;
    url: string;
  };
}

interface DownloadInfo {
  thumbnail: string;
  video_url: string;
  type: string;
}

export default function App() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<VideoResult[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<VideoResult | null>(null);
  const [downloadInfo, setDownloadInfo] = useState<DownloadInfo | null>(null);
  const [fetchingDownload, setFetchingDownload] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResults([]);
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await response.json();
      if (Array.isArray(data)) {
        setResults(data);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to find any videos. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getDownloadInfo = async (video: VideoResult) => {
    setSelectedVideo(video);
    setFetchingDownload(true);
    setDownloadInfo(null);
    setError(null);
    
    try {
      const response = await fetch(`/api/download-info?url=${encodeURIComponent(video.url)}`);
      if (!response.ok) throw new Error('Failed to fetch download links');
      const data = await response.json();
      setDownloadInfo(data);
    } catch (err) {
      console.error(err);
      setError('Could not fetch download links for this video.');
    } finally {
      setFetchingDownload(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center font-bold text-black rotate-3">S</div>
            <span className="text-xl font-black tracking-tighter uppercase italic">SILA-MD <span className="text-orange-600">VIDEO</span></span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-xs uppercase font-bold tracking-widest text-white/50 hover:text-white transition-colors">How it works</a>
            <a href="#" className="text-xs uppercase font-bold tracking-widest text-white/50 hover:text-white transition-colors">API</a>
            <div className="flex items-center gap-3 pl-6 border-l border-white/10">
              <Github size={18} className="text-white/40 hover:text-white cursor-pointer transition-colors" />
              <Instagram size={18} className="text-white/40 hover:text-white cursor-pointer transition-colors" />
              <MessageCircle size={18} className="text-white/40 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-4 italic"
          >
            Video <span className="text-orange-600">Downloader</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/40 text-lg max-w-2xl mx-auto font-medium"
          >
            Fast, free, and secure YouTube video downloading. 
            Just paste the name or link and let SILA-MD do the magic.
          </motion.p>
        </div>

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto mb-20">
          <form onSubmit={handleSearch} className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-white/30 group-focus-within:text-orange-500 transition-colors">
              <Search size={24} />
            </div>
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search or paste YouTube URL..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 pl-14 pr-40 text-xl font-medium focus:outline-none focus:ring-2 focus:ring-orange-600/50 focus:border-orange-600 transition-all placeholder:text-white/20"
            />
            <button 
              type="submit"
              disabled={loading}
              className="absolute right-3 inset-y-3 bg-orange-600 hover:bg-orange-500 disabled:bg-orange-800 text-black font-black uppercase text-sm tracking-widest px-8 rounded-xl transition-all active:scale-95 flex items-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : "Search"}
            </button>
          </form>
          
          <div className="flex items-center justify-center gap-4 mt-6 text-[10px] uppercase font-black tracking-[0.2em] text-white/20">
            <span>MP4 HIGH QUALITY</span>
            <div className="w-1 h-1 bg-white/20 rounded-full" />
            <span>NO REGISTRATION</span>
            <div className="w-1 h-1 bg-white/20 rounded-full" />
            <span>UNLIMITED DOWNLOADS</span>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto mb-12 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-center font-bold flex items-center justify-center gap-2"
          >
            <Info size={18} />
            {error}
          </motion.div>
        )}

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {results.map((video, idx) => (
              <motion.div
                key={video.videoId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-orange-600/50 transition-all hover:scale-[1.02] cursor-pointer"
                onClick={() => getDownloadInfo(video)}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Download className="text-orange-600" size={48} />
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-black tracking-widest">
                    {video.timestamp}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="font-bold text-lg line-clamp-2 leading-tight group-hover:text-orange-500 transition-colors">
                      {video.title}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-black tracking-widest text-white/30 uppercase mt-4">
                    <span className="flex items-center gap-1"><Play size={10} /> {video.views.toLocaleString()} VIEWS</span>
                    <span>{video.author.name}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {!loading && results.length === 0 && !error && (
          <div className="text-center py-20 opacity-20">
            <Youtube size={120} className="mx-auto mb-6" />
            <p className="text-2xl font-black uppercase tracking-tighter italic">Waiting for your request</p>
          </div>
        )}
      </main>

      {/* Download Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#111] border border-white/10 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl shadow-orange-600/10"
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-8">
                  <div className="flex gap-6">
                    <div className="w-32 h-32 rounded-xl overflow-hidden border border-white/10 shrink-0">
                      <img src={selectedVideo.thumbnail} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black tracking-tight leading-tight mb-2 line-clamp-2 italic">{selectedVideo.title}</h2>
                      <p className="text-white/40 text-sm mb-4">By {selectedVideo.author.name}</p>
                      <div className="flex gap-4">
                        <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase text-white/40">{selectedVideo.timestamp}</span>
                        <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase text-white/40">{selectedVideo.views.toLocaleString()} VIEWS</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedVideo(null)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/50 hover:text-white"
                  >
                    <Loader2 size={24} className="rotate-45" />
                  </button>
                </div>

                <div className="space-y-4">
                  {fetchingDownload ? (
                    <div className="py-12 flex flex-col items-center justify-center gap-4 text-orange-600">
                      <Loader2 className="animate-spin" size={48} />
                      <p className="text-xs font-black tracking-[0.3em] uppercase">Generating Download Links...</p>
                    </div>
                  ) : downloadInfo ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Option 1: Direct Download */}
                      <a 
                        href={downloadInfo.video_url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="group flex flex-col gap-1 items-center justify-center p-8 bg-orange-600 hover:bg-orange-500 rounded-2xl transition-all active:scale-[0.98]"
                      >
                        <Download size={32} className="text-black mb-2" />
                        <span className="text-black font-black text-sm tracking-widest uppercase">Simple Download</span>
                        <span className="text-black/50 text-[10px] font-bold uppercase tracking-widest">Normal MP4 Quality</span>
                      </a>

                      {/* Option 2: File Method */}
                      <button 
                        onClick={() => {
                          const link = document.createElement('a');
                          link.href = downloadInfo.video_url;
                          link.download = `${selectedVideo.title}.mp4`;
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        }}
                        className="group flex flex-col gap-1 items-center justify-center p-8 bg-white/5 border border-white/10 hover:border-orange-600/50 rounded-2xl transition-all active:scale-[0.98]"
                      >
                        <Play size={32} className="text-white/60 group-hover:text-orange-500 transition-colors mb-2" />
                        <span className="text-white font-black text-sm tracking-widest uppercase">Save as Media</span>
                        <span className="text-white/30 text-[10px] font-bold uppercase tracking-widest">Best for Storage</span>
                      </button>
                    </div>
                  ) : (
                    <div className="py-8 text-center text-red-500 font-bold uppercase tracking-widest text-[10px]">
                      {error || "Wait for conversion..."}
                    </div>
                  )}
                  
                  <div className="p-4 bg-white/5 border border-white/5 rounded-xl flex items-center gap-3">
                    <Info size={16} className="text-white/20 shrink-0" />
                    <p className="text-[10px] font-medium text-white/30 leading-relaxed uppercase tracking-widest">
                      Your download will start instantly. If it opens in a new tab, right click and select "Save video as...". All downloads are high quality.
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-8 py-4 bg-white/5 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] font-black tracking-widest text-white/20 uppercase">SILA-MD CLOUD ENGINE V2.0</span>
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                  <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-orange-600 rounded flex items-center justify-center font-bold text-black text-xs rotate-3">S</div>
              <span className="text-lg font-black tracking-tighter uppercase italic">SILA-MD</span>
            </div>
            <p className="text-white/20 text-xs font-bold leading-relaxed max-w-sm uppercase tracking-widest">
              Built for speed. Powered by SILA-MD Technology. 
              The ultimate tool for media preservation.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-black tracking-[0.2em] text-white/20 uppercase">Social</span>
              <a href="#" className="text-[11px] font-black uppercase text-white hover:text-orange-600 transition-colors">Instagram</a>
              <a href="#" className="text-[11px] font-black uppercase text-white hover:text-orange-600 transition-colors">WhatsApp</a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-black tracking-[0.2em] text-white/20 uppercase">Legal</span>
              <a href="#" className="text-[11px] font-black uppercase text-white hover:text-orange-600 transition-colors">Privacy</a>
              <a href="#" className="text-[11px] font-black uppercase text-white hover:text-orange-600 transition-colors">Terms</a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-black tracking-[0.2em] text-white/20 uppercase">Status</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[11px] font-black uppercase text-white">All Systems Go</span>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 text-center text-[10px] font-black tracking-[0.3em] text-white/10 uppercase">
          © 2026 SILA-MD MULTIMEDIA CORP. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
}
