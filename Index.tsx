import { useState, useEffect, useRef, useCallback } from "react";
import { 
  Menu, X, Clock, ChevronDown, Music, Heart, Play, Music2, 
  ExternalLink, RotateCcw, Mic, MicOff, ChevronUp 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import heroBg from "@/assets/hero-bg.jpg";
import { songs } from "@/data/songs";

// ============= NAVBAR =============
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleDateString("en-US", { month: "short", day: "numeric" }) +
          " • " +
          now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Songs", href: "#songs" },
    { label: "Prayer", href: "https://nlag.in/prayer/", external: true },
    { label: "Location", href: "https://nlag.in/location/", external: true },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? "bg-background/95 backdrop-blur-xl shadow-lg border-b border-border/50" : "bg-transparent"
    }`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center gap-3 group">
            <img src={logo} alt="NLAG Logo" className="h-8 md:h-10 transition-transform duration-300 group-hover:scale-110" />
            <span className="font-bold text-lg md:text-xl tracking-tight hidden sm:block">NLAG</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noopener noreferrer" : undefined}
                className="relative text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full">
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" /><span>{currentTime}</span>
            </div>
            <Button asChild variant="default" className="hidden sm:flex rounded-full px-6 font-semibold shadow-lg hover:shadow-primary/30 transition-all duration-300">
              <a href="https://nlag.in/giving/" target="_blank" rel="noopener noreferrer">Giving</a>
            </Button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        <div className={`md:hidden overflow-hidden transition-all duration-500 ${isMobileMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="py-4 space-y-1 border-t border-border/30">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noopener noreferrer" : undefined}
                onClick={() => setIsMobileMenuOpen(false)} className="block py-3 px-4 text-base font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-lg transition-all duration-300">
                {link.label}
              </a>
            ))}
            <a href="https://nlag.in/giving/" target="_blank" rel="noopener noreferrer" className="block py-3 px-4 mt-2 text-center font-semibold bg-primary text-primary-foreground rounded-full">Giving</a>
            <div className="flex items-center justify-center gap-2 py-3 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" /><span>{currentTime}</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

// ============= HERO =============
const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${heroBg})` }} />
    <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
    <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
    <div className="relative z-10 container mx-auto px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/60 backdrop-blur-sm border border-border/30 mb-8 animate-slide-up opacity-0">
          <Music className="w-4 h-4 text-primary" /><span className="text-sm font-medium text-muted-foreground">Worship Songs & Lyrics</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-slide-up opacity-0 delay-100">
          Welcome to <span className="text-primary relative">NLAG<span className="absolute -bottom-2 left-0 right-0 h-1 bg-primary/50 rounded-full" /></span>
        </h1>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-light text-gradient mb-6 animate-slide-up opacity-0 delay-200">Song Lyrics</h2>
        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up opacity-0 delay-300">
          <span className="font-medium text-foreground">Transforming Lives</span> • <span className="font-medium text-foreground">Touching Nations</span>
          <br /><span className="text-sm sm:text-base mt-2 block">See what God has done — and what He will do through you</span>
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up opacity-0 delay-400">
          <Button asChild size="lg" className="w-full sm:w-auto rounded-full px-8 py-6 text-base font-semibold shadow-lg hover:shadow-primary/40 transition-all duration-300 hover:scale-105">
            <a href="#songs" className="flex items-center gap-2"><Music className="w-5 h-5" />View Songs</a>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto rounded-full px-8 py-6 text-base font-semibold bg-secondary/50 border-border/50 backdrop-blur-sm hover:bg-secondary hover:border-primary/50 transition-all duration-300">
            <a href="#lyrics-container" className="flex items-center gap-2"><Heart className="w-5 h-5" />Lyrics</a>
          </Button>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
        <a href="#songs" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <span className="text-xs font-medium uppercase tracking-widest">Scroll</span><ChevronDown className="w-5 h-5" />
        </a>
      </div>
    </div>
  </section>
);

// ============= SONG CARD =============
interface SongCardProps { index: number; title: string; isActive: boolean; onClick: () => void; }
const SongCard = ({ index, title, isActive, onClick }: SongCardProps) => (
  <button onClick={onClick} className={`group w-full text-left p-4 sm:p-5 rounded-xl transition-all duration-300 ${
    isActive ? "bg-primary/10 border-primary/30 shadow-lg" : "bg-card/40 border-border/30 hover:bg-card/60 hover:border-border/50"
  } border backdrop-blur-sm`}>
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
        isActive ? "bg-primary text-primary-foreground" : "bg-secondary group-hover:bg-primary group-hover:text-primary-foreground"
      }`}>
        <span className="group-hover:hidden font-semibold text-sm sm:text-base">{String(index).padStart(2, "0")}</span>
        <Play className="hidden group-hover:block w-4 h-4 sm:w-5 sm:h-5 fill-current" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className={`font-semibold text-sm sm:text-base truncate transition-colors duration-300 ${isActive ? "text-primary" : "text-foreground group-hover:text-primary"}`}>{title}</h3>
        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1"><Music2 className="w-3 h-3" />Worship Song</p>
      </div>
      {isActive && (
        <div className="flex gap-1">
          <span className="w-1 h-4 bg-primary rounded-full animate-pulse" />
          <span className="w-1 h-4 bg-primary rounded-full animate-pulse delay-100" />
          <span className="w-1 h-4 bg-primary rounded-full animate-pulse delay-200" />
        </div>
      )}
    </div>
  </button>
);

// ============= SONG LIST =============
interface SongListProps { songs: typeof songs; activeSongIndex: number; onSongSelect: (index: number) => void; }
const SongList = ({ songs, activeSongIndex, onSongSelect }: SongListProps) => (
  <section id="songs" className="py-20 sm:py-28 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    <div className="absolute top-20 right-0 w-72 h-72 bg-primary/5 rounded-full blur-[100px]" />
    <div className="absolute bottom-20 left-0 w-72 h-72 bg-primary/5 rounded-full blur-[100px]" />
    <div className="container mx-auto px-4 relative z-10">
      <div className="text-center mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/60 border border-border/30 mb-6">
          <Music2 className="w-4 h-4 text-primary" /><span className="text-sm font-medium text-muted-foreground">Our Collection</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">Song <span className="text-primary">Lyrics</span></h2>
        <p className="text-muted-foreground max-w-md mx-auto">Select a song to view lyrics with synchronized scrolling</p>
      </div>
      <div className="max-w-3xl mx-auto">
        <div className="grid gap-3 sm:gap-4">
          {songs.map((song, index) => (
            <SongCard key={index} index={index + 1} title={song.title} isActive={activeSongIndex === index} onClick={() => onSongSelect(index)} />
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ============= LYRICS VIEWER =============
interface LyricsViewerProps { lyrics: string[]; bpm: number; songTitle: string; }
const LyricsViewer = ({ lyrics, bpm, songTitle }: LyricsViewerProps) => {
  const [activeLine, setActiveLine] = useState(0);
  const [isMicActive, setIsMicActive] = useState(false);
  const [micVolume, setMicVolume] = useState(0);
  const lyricsContainerRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationRef = useRef<number | null>(null);
  const lastTriggerRef = useRef<number>(0);

  useEffect(() => { setActiveLine(0); }, [lyrics]);

  const scrollToActiveLine = useCallback((lineIndex: number) => {
    document.getElementById(`lyric-line-${lineIndex}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const handleLineClick = (index: number) => { setActiveLine(index); scrollToActiveLine(index); };
  const handleReset = () => { setActiveLine(0); scrollToActiveLine(0); };
  const handlePrevLine = () => { const newLine = Math.max(0, activeLine - 1); setActiveLine(newLine); scrollToActiveLine(newLine); };
  const handleNextLine = () => { const newLine = Math.min(lyrics.length - 1, activeLine + 1); setActiveLine(newLine); scrollToActiveLine(newLine); };

  const stopMic = useCallback(() => {
    if (animationRef.current) { cancelAnimationFrame(animationRef.current); animationRef.current = null; }
    if (streamRef.current) { streamRef.current.getTracks().forEach(track => track.stop()); streamRef.current = null; }
    if (audioContextRef.current) { audioContextRef.current.close(); audioContextRef.current = null; }
    analyserRef.current = null;
    setIsMicActive(false);
    setMicVolume(0);
  }, []);

  const toggleMic = async () => {
    if (isMicActive) { stopMic(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const audioCtx = new AudioContext();
      audioContextRef.current = audioCtx;
      const mic = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyserRef.current = analyser;
      mic.connect(analyser);
      analyser.fftSize = 256;
      const data = new Uint8Array(analyser.frequencyBinCount);
      setIsMicActive(true);
      const detectMic = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(data);
        const volume = data.reduce((a, b) => a + b) / data.length;
        setMicVolume(Math.min(100, volume * 1.5));
        const now = Date.now();
        if (volume > 35 && now - lastTriggerRef.current > 600) {
          lastTriggerRef.current = now;
          setActiveLine((prev) => { const next = prev + 1 >= lyrics.length ? 0 : prev + 1; scrollToActiveLine(next); return next; });
        }
        animationRef.current = requestAnimationFrame(detectMic);
      };
      detectMic();
    } catch (e) { console.warn("Mic not accessible", e); }
  };

  useEffect(() => { return () => { stopMic(); }; }, [stopMic]);

  return (
    <section id="lyrics-container" className="py-16 sm:py-24 relative min-h-screen">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[180px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[120px]" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-6 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Music2 className="w-4 h-4 text-primary" /><span className="text-xs font-medium text-primary uppercase tracking-wider">Now Playing</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-1">{songTitle}</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">{bpm} BPM • Tap line to jump</p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div ref={lyricsContainerRef} className="relative glass-card rounded-3xl p-4 sm:p-8 md:p-12 overflow-hidden border border-border/30">
            {isMicActive && (
              <div className="absolute top-0 left-0 right-0 h-1 bg-secondary/50 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary via-accent to-primary transition-all duration-75" style={{ width: `${micVolume}%` }} />
              </div>
            )}
            <div className="space-y-3 sm:space-y-4 max-h-[50vh] overflow-y-auto scrollbar-hide py-4">
              {lyrics.map((line, index) => {
                const isActive = activeLine === index;
                const isPast = index < activeLine;
                const distance = Math.abs(index - activeLine);
                return (
                  <div key={index} id={`lyric-line-${index}`} onClick={() => handleLineClick(index)}
                    className={`text-center cursor-pointer transition-all duration-400 ease-out py-3 px-6 rounded-xl select-none ${
                      isActive ? "text-primary font-bold text-xl sm:text-2xl md:text-3xl scale-[1.02] bg-primary/15 shadow-lg shadow-primary/10 border border-primary/30" 
                      : isPast ? "text-muted-foreground/40 text-sm sm:text-base"
                      : distance === 1 ? "text-muted-foreground/70 text-base sm:text-lg hover:text-foreground hover:bg-secondary/40"
                      : "text-muted-foreground/50 text-sm sm:text-base hover:text-muted-foreground hover:bg-secondary/30"
                    }`}
                    style={{ transform: isActive ? 'scale(1.02)' : `scale(${1 - distance * 0.01})`, opacity: isActive ? 1 : Math.max(0.3, 1 - distance * 0.15) }}>
                    {line}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 sm:gap-4 mt-6">
            <div className="flex items-center gap-1 bg-secondary/30 rounded-full p-1">
              <Button onClick={handlePrevLine} variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-secondary" disabled={activeLine === 0}><ChevronUp className="w-5 h-5" /></Button>
              <Button onClick={handleNextLine} variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-secondary" disabled={activeLine === lyrics.length - 1}><ChevronDown className="w-5 h-5" /></Button>
            </div>
            <Button onClick={toggleMic} variant={isMicActive ? "default" : "outline"} size="lg"
              className={`rounded-full px-6 sm:px-8 gap-2 h-12 sm:h-14 text-base font-semibold transition-all duration-300 ${
                isMicActive ? "bg-primary shadow-lg shadow-primary/40 animate-pulse" : "bg-secondary/50 border-border/50 hover:bg-secondary"
              }`}>
              {isMicActive ? (<><Mic className="w-5 h-5" /><span className="hidden sm:inline">Listening...</span></>) : (<><MicOff className="w-5 h-5" /><span className="hidden sm:inline">Start Mic</span></>)}
            </Button>
            <Button onClick={handleReset} variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-secondary/30 hover:bg-secondary"><RotateCcw className="w-5 h-5" /></Button>
          </div>
          <div className="mt-6 px-4">
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground font-mono w-8">{activeLine + 1}</span>
              <div className="flex-1 h-1.5 bg-secondary/50 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300 rounded-full" style={{ width: `${((activeLine + 1) / lyrics.length) * 100}%` }} />
              </div>
              <span className="text-xs text-muted-foreground font-mono w-8 text-right">{lyrics.length}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============= FOOTER =============
const Footer = () => {
  const links = [
    { label: "Prayer", href: "https://nlag.in/prayer/" },
    { label: "Location", href: "https://nlag.in/location/" },
    { label: "Giving", href: "https://nlag.in/giving/" },
  ];
  return (
    <footer className="relative py-12 sm:py-16 border-t border-border/30">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card/30" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center gap-8">
          <a href="#" className="flex items-center gap-3 group">
            <img src={logo} alt="NLAG Logo" className="h-10 transition-transform duration-300 group-hover:scale-110" />
            <span className="font-bold text-xl tracking-tight">NLAG</span>
          </a>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
                {link.label}<ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground max-w-md">
            <span className="font-medium text-foreground">Transforming Lives</span> • <span className="font-medium text-foreground">Touching Nations</span>
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Made with</span><Heart className="w-3 h-3 text-primary fill-primary" /><span>© {new Date().getFullYear()} NLAG. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============= MAIN PAGE =============
const Index = () => {
  const [activeSongIndex, setActiveSongIndex] = useState(0);

  const handleSongSelect = (index: number) => {
    setActiveSongIndex(index);
    setTimeout(() => {
      document.getElementById("lyrics-container")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <SongList songs={songs} activeSongIndex={activeSongIndex} onSongSelect={handleSongSelect} />
      <LyricsViewer lyrics={songs[activeSongIndex].lyrics} bpm={songs[activeSongIndex].bpm} songTitle={songs[activeSongIndex].title} />
      <Footer />
    </div>
  );
};

export default Index;
