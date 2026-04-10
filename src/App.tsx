import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Timer as TimerIcon, 
  BarChart2, 
  Home, 
  BookOpen, 
  Brain, 
  PenTool, 
  Calculator,
  ChevronDown,
  Maximize2,
  X
} from 'lucide-react';
import { PLAYLISTS, Playlist, Track } from './lib/data';

export default function App() {
  const [currentPlaylist, setCurrentPlaylist] = useState<Playlist | null>(null);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [view, setView] = useState<'home' | 'playlists' | 'stats'>('home');
  const [isPlayerExpanded, setIsPlayerExpanded] = useState(false);
  const [timerMode, setTimerMode] = useState<number>(25); // minutes
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [studyStats, setStudyStats] = useState({ totalMinutes: 0, sessions: 0 });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play blocked:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTimerActive) {
      setIsTimerActive(false);
      setIsPlaying(false); // Stop music when timer ends
      setStudyStats(prev => ({
        totalMinutes: prev.totalMinutes + timerMode,
        sessions: prev.sessions + 1
      }));
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timeLeft, timerMode]);

  const togglePlay = () => {
    if (!currentTrack && PLAYLISTS.length > 0) {
      handleSelectPlaylist(PLAYLISTS[0]);
      return;
    }
    setIsPlaying(!isPlaying);
  };

  const handleSelectPlaylist = (playlist: Playlist) => {
    setCurrentPlaylist(playlist);
    setCurrentTrack(playlist.tracks[0]);
    setIsPlaying(true);
    setView('home');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = (minutes: number) => {
    setTimerMode(minutes);
    setTimeLeft(minutes * 60);
    setIsTimerActive(true);
    
    // Start music if not already playing
    if (!currentTrack && PLAYLISTS.length > 0) {
      setCurrentPlaylist(PLAYLISTS[0]);
      setCurrentTrack(PLAYLISTS[0].tracks[0]);
    }
    setIsPlaying(true);
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-neuro-beige overflow-hidden relative shadow-2xl">
      <audio 
        ref={audioRef} 
        src={currentTrack?.url} 
        onEnded={() => {
          setIsPlaying(false);
        }}
      />
      {/* Header */}
      <header className="p-6 flex justify-between items-center">
        <div>
          <h1 className="font-serif text-2xl font-bold tracking-tight">NeuroFlow</h1>
          <p className="text-xs text-neuro-ink/60 uppercase tracking-widest font-medium">Música & Ciência</p>
        </div>
        <button 
          onClick={() => setView('stats')}
          className="p-2 rounded-full hover:bg-black/5 transition-colors"
        >
          <BarChart2 size={24} />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-6 pb-32">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {/* Welcome Section */}
              <section className="pt-4">
                <h2 className="font-serif text-3xl mb-2">Olá, pronto para focar?</h2>
                <p className="text-neuro-ink/70">Escolha uma intenção para sua sessão de hoje.</p>
              </section>

              {/* Quick Timer Section */}
              <section className="glass-card p-6 rounded-3xl">
                <div className="flex items-center gap-3 mb-4">
                  <TimerIcon size={20} className="text-neuro-ink/60" />
                  <h3 className="font-medium">Sessão de Foco</h3>
                </div>
                <div className="flex justify-between gap-2">
                  {[25, 50, 90].map((mins) => (
                    <button
                      key={mins}
                      onClick={() => startTimer(mins)}
                      className={`flex-1 py-3 rounded-2xl transition-all ${
                        timerMode === mins && isTimerActive 
                          ? 'bg-neuro-ink text-white' 
                          : 'bg-white/50 hover:bg-white'
                      }`}
                    >
                      <span className="block text-lg font-bold">{mins}</span>
                      <span className="text-[10px] uppercase tracking-tighter opacity-70">minutos</span>
                    </button>
                  ))}
                </div>
                {isTimerActive && (
                  <div className="mt-6 text-center">
                    <div className="text-5xl font-serif font-light mb-2">{formatTime(timeLeft)}</div>
                    <button 
                      onClick={() => setIsTimerActive(false)}
                      className="text-xs uppercase tracking-widest font-bold text-neuro-ink/40 hover:text-neuro-ink"
                    >
                      Cancelar Sessão
                    </button>
                  </div>
                )}
              </section>

              {/* Playlists Grid */}
              <section>
                <div className="flex justify-between items-end mb-4">
                  <h3 className="font-serif text-xl">Curadoria Estratégica</h3>
                  <button 
                    onClick={() => setView('playlists')}
                    className="text-xs font-bold uppercase tracking-widest text-neuro-ink/50"
                  >
                    Ver Todas
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {PLAYLISTS.slice(0, 4).map((playlist) => (
                    <button
                      key={playlist.id}
                      onClick={() => handleSelectPlaylist(playlist)}
                      className={`${playlist.color} p-5 rounded-3xl text-left transition-transform active:scale-95 flex flex-col h-40 justify-between border border-black/5`}
                    >
                      <div className="p-2 bg-white/50 rounded-xl w-fit">
                        {playlist.id === 'reading' && <BookOpen size={20} />}
                        {playlist.id === 'memorization' && <Brain size={20} />}
                        {playlist.id === 'writing' && <PenTool size={20} />}
                        {playlist.id === 'calculation' && <Calculator size={20} />}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm leading-tight">{playlist.title}</h4>
                        <p className="text-[10px] opacity-60 mt-1 uppercase tracking-tighter">{playlist.tracks.length} músicas</p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {view === 'playlists' && (
            <motion.div
              key="playlists"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setView('home')} className="p-2 rounded-full bg-white/50">
                  <SkipBack size={20} />
                </button>
                <h2 className="font-serif text-2xl">Playlists</h2>
              </div>
              {PLAYLISTS.map((playlist) => (
                <div 
                  key={playlist.id}
                  className={`${playlist.color} p-6 rounded-3xl border border-black/5 space-y-4`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-serif text-xl font-bold">{playlist.title}</h3>
                      <p className="text-sm opacity-70">{playlist.description}</p>
                    </div>
                    <button 
                      onClick={() => handleSelectPlaylist(playlist)}
                      className="p-4 bg-neuro-ink text-white rounded-full shadow-lg"
                    >
                      <Play size={20} fill="currentColor" />
                    </button>
                  </div>
                  <div className="pt-4 border-t border-black/5">
                    <p className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-2">Intenção Cognitiva</p>
                    <p className="text-xs italic leading-relaxed">{playlist.intention}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {view === 'stats' && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4 mb-8">
                <button onClick={() => setView('home')} className="p-2 rounded-full bg-white/50">
                  <X size={20} />
                </button>
                <h2 className="font-serif text-2xl">Seu Progresso</h2>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-3xl shadow-sm">
                  <p className="text-xs uppercase tracking-widest opacity-50 mb-1">Total Focado</p>
                  <div className="text-3xl font-serif">{studyStats.totalMinutes} <span className="text-sm font-sans">min</span></div>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm">
                  <p className="text-xs uppercase tracking-widest opacity-50 mb-1">Sessões</p>
                  <div className="text-3xl font-serif">{studyStats.sessions}</div>
                </div>
              </div>

              <div className="bg-neuro-ink text-white p-8 rounded-[40px] space-y-6">
                <h3 className="font-serif text-xl">Dica da Musicista</h3>
                <p className="text-sm leading-relaxed opacity-80 italic">
                  "A música barroca, com seu ritmo constante de 60 batidas por minuto, é ideal para induzir o estado Alpha no cérebro, perfeito para leitura densa."
                </p>
                <div className="flex items-center gap-3 pt-4">
                  <div className="w-10 h-10 rounded-full bg-neuro-beige/20" />
                  <div>
                    <p className="text-xs font-bold">Clara Mendes</p>
                    <p className="text-[10px] opacity-50">Curadora & Musicista</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Mini Player */}
      {currentTrack && (
        <motion.div 
          layoutId="player"
          className={`fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50 transition-all duration-500 ${
            isPlayerExpanded ? 'h-full bg-neuro-beige pt-12' : 'h-24 bg-white/80 backdrop-blur-xl border-t border-black/5'
          }`}
        >
          {isPlayerExpanded ? (
            <div className="px-8 flex flex-col h-full">
              <button 
                onClick={() => setIsPlayerExpanded(false)}
                className="mb-8 p-2 w-fit rounded-full hover:bg-black/5"
              >
                <ChevronDown size={28} />
              </button>
              
              <div className="flex-1 flex flex-col items-center justify-center space-y-12">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`w-64 h-64 rounded-[40px] shadow-2xl flex items-center justify-center ${currentPlaylist?.color || 'bg-neuro-blue'}`}
                >
                  <div className="scale-150 opacity-20">
                    {currentPlaylist?.id === 'reading' && <BookOpen size={64} />}
                    {currentPlaylist?.id === 'memorization' && <Brain size={64} />}
                    {currentPlaylist?.id === 'writing' && <PenTool size={64} />}
                    {currentPlaylist?.id === 'calculation' && <Calculator size={64} />}
                  </div>
                </motion.div>

                <div className="text-center space-y-2">
                  <h2 className="font-serif text-3xl font-bold">{currentTrack.title}</h2>
                  <p className="text-neuro-ink/60 uppercase tracking-widest text-xs font-bold">{currentTrack.composer}</p>
                </div>

                <div className="w-full space-y-4">
                  <div className="h-1 w-full bg-black/5 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-neuro-ink"
                      initial={{ width: "0%" }}
                      animate={{ width: "35%" }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-bold opacity-40 uppercase tracking-tighter">
                    <span>1:12</span>
                    <span>{Math.floor(currentTrack.duration / 60)}:{currentTrack.duration % 60}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between w-full px-4">
                  <button className="p-4 rounded-full hover:bg-black/5 transition-colors">
                    <SkipBack size={32} fill="currentColor" />
                  </button>
                  <button 
                    onClick={togglePlay}
                    className="w-20 h-20 bg-neuro-ink text-white rounded-full flex items-center justify-center shadow-xl active:scale-90 transition-transform"
                  >
                    {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
                  </button>
                  <button className="p-4 rounded-full hover:bg-black/5 transition-colors">
                    <SkipForward size={32} fill="currentColor" />
                  </button>
                </div>
              </div>
              
              <div className="pb-12 text-center">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30">Modo Foco Ativo</p>
              </div>
            </div>
          ) : (
            <div className="px-6 h-full flex items-center justify-between gap-4">
              <div 
                className="flex items-center gap-3 flex-1 cursor-pointer"
                onClick={() => setIsPlayerExpanded(true)}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${currentPlaylist?.color || 'bg-neuro-blue'}`}>
                   {currentPlaylist?.id === 'reading' && <BookOpen size={20} />}
                   {currentPlaylist?.id === 'memorization' && <Brain size={20} />}
                   {currentPlaylist?.id === 'writing' && <PenTool size={20} />}
                   {currentPlaylist?.id === 'calculation' && <Calculator size={20} />}
                </div>
                <div className="overflow-hidden">
                  <h4 className="font-bold text-sm truncate">{currentTrack.title}</h4>
                  <p className="text-[10px] opacity-50 uppercase tracking-tighter truncate">{currentTrack.composer}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={togglePlay}
                  className="p-3 bg-neuro-ink text-white rounded-full shadow-md"
                >
                  {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-0.5" />}
                </button>
                <button 
                  onClick={() => setIsPlayerExpanded(true)}
                  className="p-3 rounded-full hover:bg-black/5"
                >
                  <Maximize2 size={20} />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Navigation Bar */}
      {!isPlayerExpanded && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-xl border-t border-black/5 px-8 py-4 flex justify-between items-center z-40">
          <button 
            onClick={() => setView('home')}
            className={`flex flex-col items-center gap-1 ${view === 'home' ? 'text-neuro-ink' : 'text-neuro-ink/30'}`}
          >
            <Home size={24} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">Início</span>
          </button>
          <button 
            onClick={() => setView('playlists')}
            className={`flex flex-col items-center gap-1 ${view === 'playlists' ? 'text-neuro-ink' : 'text-neuro-ink/30'}`}
          >
            <BookOpen size={24} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">Sessões</span>
          </button>
          <button 
            onClick={() => setView('stats')}
            className={`flex flex-col items-center gap-1 ${view === 'stats' ? 'text-neuro-ink' : 'text-neuro-ink/30'}`}
          >
            <BarChart2 size={24} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">Stats</span>
          </button>
        </nav>
      )}
    </div>
  );
}
