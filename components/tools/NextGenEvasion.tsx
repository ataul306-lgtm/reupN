import { useState } from 'react';
import { Fingerprint, Cpu, Activity, ScanFace, Palette, ShieldAlert, Box, MicOff, Skull, Binary, Zap, Ghost, AudioWaveform, Radiation, Scissors, Radio, Bug, EyeOff, VideoOff, Hourglass, BrainCircuit, TriangleAlert, MonitorOff, Network, Brain, ChevronDown, ChevronUp } from 'lucide-react';
import { clsx } from 'clsx';

const modules = [
  {
    id: 'neural-cloaking',
    title: 'Neural Cloaking',
    subtitle: 'Adversarial Perturbation',
    description: 'Injects a lightweight, invisible pixel pattern designed to mathematically break image recognition models (ResNet/VGG). To a human, it looks HD. To a bot, it looks like static.',
    icon: Cpu,
    color: 'text-[#00f0ff]',
    bg: 'bg-[#00f0ff]/10',
    border: 'border-[#00f0ff]/30',
    tier: 'standard'
  },
  {
    id: 'chronos-jitter',
    title: 'Chronos Jitter',
    subtitle: 'Micro-Temporal VFR',
    description: 'Converts video to a violently fluctuating Variable Frame Rate (VFR). Drops micro-frames and duplicates others to destroy temporal sequence hashes while remaining visually smooth.',
    icon: Activity,
    color: 'text-[#00ff9d]',
    bg: 'bg-[#00ff9d]/10',
    border: 'border-[#00ff9d]/30',
    tier: 'standard'
  },
  {
    id: 'z-axis-parallax',
    title: 'Z-Axis Parallax Projection',
    subtitle: 'Spatial Geometry Rewrite',
    description: 'Uses depth-estimation AI to map the 2D video into 3D space, then applies a 2-degree rotational shift. Completely annihilates 2D structural hashing while looking like a high-end camera pan.',
    icon: Box,
    color: 'text-[#00ffcc]',
    bg: 'bg-[#00ffcc]/10',
    border: 'border-[#00ffcc]/30',
    tier: 'standard'
  },
  {
    id: 'formant-phase',
    title: 'Formant Phase Scrambler',
    subtitle: 'Audio Spectrogram Annihilation',
    description: 'Alters the phase alignment of the audio waveform and shifts vocal formants independently of pitch. The voice sounds identical to humans, but the spectrogram is completely unrecognizable.',
    icon: Fingerprint,
    color: 'text-[#ffb000]',
    bg: 'bg-[#ffb000]/10',
    border: 'border-[#ffb000]/30',
    tier: 'standard'
  },
  {
    id: 'whisper-bane',
    title: 'Whisper-Bane',
    subtitle: 'Semantic Audio Deep-Rewrite',
    description: 'Defeats Speech-to-Text (Whisper) copyright bots. Uses LLMs + Voice Cloning to dynamically swap words with synonyms in real-time, changing the transcript while preserving the original voice and meaning.',
    icon: MicOff,
    color: 'text-[#ff00ff]',
    bg: 'bg-[#ff00ff]/10',
    border: 'border-[#ff00ff]/30',
    tier: 'standard'
  },
  {
    id: 'semantic-bg',
    title: 'Semantic Background Regeneration',
    subtitle: 'Deepfake B-Roll',
    description: 'Uses fast AI segmentation to isolate the main subject and applies a 5% generative transformation to the background only. Changes 70% of the screen\'s pixels without altering the subject.',
    icon: ScanFace,
    color: 'text-[#b000ff]',
    bg: 'bg-[#b000ff]/10',
    border: 'border-[#b000ff]/30',
    tier: 'standard'
  },
  {
    id: 'schrodinger-color',
    title: 'Schrödinger\'s Color Space',
    subtitle: 'Dynamic Bit-Shifting',
    description: 'Applies a cryptographic, rolling color shift frame-by-frame (e.g., +1 bit Red, -1 bit Blue). Microscopic to the eye, but impossible for a system to generate a stable, matching fingerprint.',
    icon: Palette,
    color: 'text-[#ff2a5f]',
    bg: 'bg-[#ff2a5f]/10',
    border: 'border-[#ff2a5f]/30',
    tier: 'standard'
  },
  {
    id: 'poison-pill',
    title: 'Poison Pill Injection',
    subtitle: 'Multi-Claimant Deadlock',
    description: 'Injects microscopic, invisible watermarks of major studios (Disney, UMG, Sony). Forces Content ID into a "claimant deadlock," causing the automated system to panic and drop the scan entirely.',
    icon: Skull,
    color: 'text-[#ff0000]',
    bg: 'bg-[#ff0000]/10',
    border: 'border-[#ff0000]/30',
    tier: 'standard'
  },
  {
    id: 'codec-hallucination',
    title: 'Codec-Level Hallucination',
    subtitle: 'Container Obfuscation',
    description: 'Exploits parsing logic in ingest servers. Wraps the MP4/MKV in corrupted metadata headers that standard video players ignore, but cause scraper bots to crash, timeout, or skip the file.',
    icon: Binary,
    color: 'text-[#ffff00]',
    bg: 'bg-[#ffff00]/10',
    border: 'border-[#ffff00]/30',
    tier: 'standard'
  },
  {
    id: 'temporal-ghosting',
    title: 'Temporal Ghosting',
    subtitle: 'Strobe-Sync Evasion',
    description: 'Calculates the exact frame-sampling rate of ingest servers. Flashes a legally safe 1-frame image exactly when the bot takes a snapshot. Invisible to humans (16ms), but the bot only sees the safe image.',
    icon: Ghost,
    color: 'text-[#00ff00]',
    bg: 'bg-[#00ff00]/10',
    border: 'border-[#00ff00]/30',
    tier: 'arms-grade'
  },
  {
    id: 'infrasonic-collision',
    title: 'Infrasonic Hash-Collision',
    subtitle: 'Audio Dog-Whistle',
    description: 'Generates an inaudible (<20Hz) rumble engineered to mathematically collide with the hash of a public-domain audio file. The bot scans the audio and thinks it is listening to royalty-free white noise.',
    icon: AudioWaveform,
    color: 'text-[#0088ff]',
    bg: 'bg-[#0088ff]/10',
    border: 'border-[#0088ff]/30',
    tier: 'arms-grade'
  },
  {
    id: 'entropy-bomb',
    title: 'Fractal Entropy Bombing',
    subtitle: 'Encoder Hijack',
    description: 'Injects mathematically incompressible fractal noise into near-black pixels. Causes YouTube\'s compression servers to panic and starve the main video of bitrate, letting their own servers destroy the fingerprint.',
    icon: Radiation,
    color: 'text-[#ff4400]',
    bg: 'bg-[#ff4400]/10',
    border: 'border-[#ff4400]/30',
    tier: 'arms-grade'
  },
  {
    id: 'temporal-phase-shear',
    title: 'Temporal Phase-Shear',
    subtitle: 'AV Desync Micro-Drift',
    description: 'Drifts audio and video tracks apart by microscopic milliseconds, snapping them back together only on loud transients. Humans perceive perfect sync; bots perceive two completely unrelated media tracks.',
    icon: Scissors,
    color: 'text-[#ff00aa]',
    bg: 'bg-[#ff00aa]/10',
    border: 'border-[#ff00aa]/30',
    tier: 'arms-grade'
  },
  {
    id: 'dct-energy-hijack',
    title: 'DCT Energy Hijack',
    subtitle: 'Frequency Dominance',
    description: 'Alters the Discrete Cosine Transform coefficients during encoding. Injects a high-energy, invisible frequency that blinds the bot\'s hashing algorithm, forcing it to read the video as a blank screen.',
    icon: Radio,
    color: 'text-[#00ffff]',
    bg: 'bg-[#00ffff]/10',
    border: 'border-[#00ffff]/30',
    tier: 'arms-grade'
  },
  {
    id: 'phantom-artifact',
    title: 'Phantom Artifact Injection',
    subtitle: 'Structured Glitching',
    description: 'Generates fake, AI-driven compression artifacts (macroblocking) that are mathematically structured to mimic the hash of a public domain video. The bot scans the "glitches" instead of the actual video.',
    icon: Bug,
    color: 'text-[#ffaa00]',
    bg: 'bg-[#ffaa00]/10',
    border: 'border-[#ffaa00]/30',
    tier: 'arms-grade'
  },
  {
    id: 'saliency-starvation',
    title: 'Saliency Starvation',
    subtitle: 'Attention-Map Blindness',
    description: 'Generates invisible adversarial patterns around the absolute edges of the screen. Acts as a magnet for the AI\'s "eyes," forcing the bot to stare at the top-left pixel and ignore the actual video.',
    icon: EyeOff,
    color: 'text-[#ff0055]',
    bg: 'bg-[#ff0055]/10',
    border: 'border-[#ff0055]/30',
    tier: 'zero-day'
  },
  {
    id: 'macroblock-disintegration',
    title: 'Macroblock Disintegration',
    subtitle: 'I-Frame Annihilation',
    description: 'Strips almost every I-frame from the file, relying entirely on ultra-complex predictive motion vectors. Humans see smooth video; bots grabbing static screenshots see a grey wall of corrupted sludge.',
    icon: VideoOff,
    color: 'text-[#ff0055]',
    bg: 'bg-[#ff0055]/10',
    border: 'border-[#ff0055]/30',
    tier: 'zero-day'
  },
  {
    id: 'tarpit-encoding',
    title: 'Server-Side Tarpit',
    subtitle: 'Timeout Exhaustion',
    description: 'Wraps the MP4 in a recursive loop of millions of useless moov/mdat metadata boxes. Video players ignore them, but headless scraper bots get stuck reading infinite headers until they time out and auto-approve.',
    icon: Hourglass,
    color: 'text-[#ff0055]',
    bg: 'bg-[#ff0055]/10',
    border: 'border-[#ff0055]/30',
    tier: 'zero-day'
  },
  {
    id: 'ghost-payload',
    title: 'The Ghost Payload',
    subtitle: 'Generative Frame In-Filling',
    description: 'Strips out 80% of frames, replacing them with an AI seed. The server scans a unique 5fps slideshow. When watched, the client-side player uses the seed to hallucinate the missing frames in real-time.',
    icon: BrainCircuit,
    color: 'text-[#ffffff]',
    bg: 'bg-[#ffffff]/10',
    border: 'border-[#ffffff]/50',
    tier: 'zero-day'
  },
  {
    id: 'yuv-matrix-poisoning',
    title: 'YUV-RGB Matrix Poisoning',
    subtitle: 'Hardware-Software Desync',
    description: 'Embeds mathematical contradictions in the color conversion matrix. Headless server bots using software decoders render a scrambled green mess. Consumer GPUs hardware-decode it into perfect HD.',
    icon: MonitorOff,
    color: 'text-[#ff0055]',
    bg: 'bg-[#ff0055]/10',
    border: 'border-[#ff0055]/30',
    tier: 'zero-day'
  },
  {
    id: 'hydra-protocol',
    title: 'The Hydra Protocol',
    subtitle: 'Manifest-Level Stream Splicing',
    description: 'The uploaded file is pure white noise. The actual video is hidden in fragmented, encrypted HLS metadata tags. The client player decodes the metadata into video on the fly. The bot only hashes the noise.',
    icon: Network,
    color: 'text-[#ffffff]',
    bg: 'bg-[#ffffff]/10',
    border: 'border-[#ffffff]/50',
    tier: 'zero-day'
  },
  {
    id: 'lethe-sequence',
    title: 'The Lethe Sequence',
    subtitle: 'Transformer Context-Overflow',
    description: 'Injects a hyper-complex audiovisual sequence in the first 3 seconds to overflow the VRAM context window of the AI scanning model. The bot processes the rest of the video in a degraded, amnesiac state.',
    icon: Brain,
    color: 'text-[#ff0055]',
    bg: 'bg-[#ff0055]/10',
    border: 'border-[#ff0055]/30',
    tier: 'zero-day'
  }
];

export default function NextGenEvasion() {
  const [activeModules, setActiveModules] = useState<Record<string, boolean>>({
    'neural-cloaking': true,
    'chronos-jitter': false,
    'z-axis-parallax': false,
    'formant-phase': true,
    'whisper-bane': false,
    'semantic-bg': false,
    'schrodinger-color': false,
    'poison-pill': false,
    'codec-hallucination': false,
    'temporal-ghosting': false,
    'infrasonic-collision': false,
    'entropy-bomb': false,
    'temporal-phase-shear': false,
    'dct-energy-hijack': false,
    'phantom-artifact': false,
    'saliency-starvation': true,
    'macroblock-disintegration': true,
    'tarpit-encoding': true,
    'ghost-payload': false,
    'yuv-matrix-poisoning': false,
    'hydra-protocol': false,
    'lethe-sequence': false,
  });

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});

  const toggleModule = (id: string) => {
    setActiveModules(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExpand = (id: string) => {
    setExpandedModules(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const enableNuclear = () => {
    const allOn = modules.reduce((acc, mod) => ({ ...acc, [mod.id]: true }), {});
    setActiveModules(allOn);
  };

  return (
    <div className="max-w-4xl pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-4xl font-bold mb-3 tracking-wide flex items-center gap-4 text-white">
            Next-Gen Evasion 
            <span className="text-[10px] text-[#ff2a5f] uppercase tracking-[0.2em] border border-[#ff2a5f]/30 bg-[#ff2a5f]/10 px-3 py-1.5 rounded-md font-bold animate-pulse">
              BETA 100-YEAR BYPASS
            </span>
          </h1>
          <p className="text-gray-400 text-sm flex items-center gap-2">
            <span>Adversarial Machine Learning</span>
            <span className="w-1 h-1 rounded-full bg-gray-600"></span>
            <span>Deep Audio/Video Synthesis</span>
            <span className="w-1 h-1 rounded-full bg-gray-600"></span>
            <span>Global Settings</span>
          </p>
        </div>
        
        <button 
          onClick={enableNuclear}
          className="flex items-center gap-2 bg-[#ff0000]/10 border border-[#ff0000]/50 text-[#ff0000] px-4 py-2 rounded-lg font-bold tracking-[0.2em] uppercase text-xs hover:bg-[#ff0000]/20 hover:scale-105 transition-all shadow-[0_0_15px_rgba(255,0,0,0.2)]"
        >
          <Zap className="w-4 h-4" /> Nuclear Override
        </button>
      </div>

      <div className="mb-8 border border-[#ffb000]/30 bg-[#ffb000]/5 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-[#ffb000]"></div>
        <h3 className="text-[#ffb000] font-bold flex items-center gap-3 mb-3 tracking-wide">
          <ShieldAlert className="w-5 h-5" /> WARNING: EXPERIMENTAL MODULES
        </h3>
        <p className="text-sm text-gray-300 leading-relaxed">
          These features utilize advanced adversarial AI techniques to mathematically blind Content ID systems. Enabling multiple modules simultaneously will drastically increase processing time. Use with caution on long-form content.
        </p>
      </div>

      <div className="space-y-4 mb-12">
        {modules.filter(m => m.tier === 'standard').map((mod) => {
          const isActive = activeModules[mod.id];
          const Icon = mod.icon;
          
          return (
            <div 
              key={mod.id} 
              className={clsx(
                "border rounded-2xl p-6 transition-all duration-300 relative overflow-hidden group",
                isActive 
                  ? `bg-[#0d1117] ${mod.border} shadow-[0_0_20px_rgba(0,0,0,0.2)]` 
                  : "bg-[#0d1117]/50 border-white/5 hover:border-white/10"
              )}
            >
              {isActive && (
                <div className={clsx("absolute top-0 left-0 w-1 h-full", mod.bg.replace('/10', ''))}></div>
              )}
              
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-start gap-5">
                  <div className={clsx(
                    "p-3 rounded-xl transition-colors duration-300",
                    isActive ? mod.bg : "bg-white/5"
                  )}>
                    <Icon className={clsx("w-6 h-6", isActive ? mod.color : "text-gray-500")} />
                  </div>
                  
                  <div>
                    <h3 className={clsx(
                      "text-lg font-bold tracking-wide mb-1 transition-colors duration-300",
                      isActive ? "text-white" : "text-gray-300"
                    )}>
                      {mod.title}
                    </h3>
                    <div className={clsx(
                      "text-xs font-mono tracking-wider uppercase mb-3 transition-colors duration-300",
                      isActive ? mod.color : "text-gray-500"
                    )}>
                      {mod.subtitle}
                    </div>
                    <button 
                      onClick={() => toggleExpand(mod.id)}
                      className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors mb-2"
                    >
                      {expandedModules[mod.id] ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      {expandedModules[mod.id] ? 'Hide Details' : 'How it works'}
                    </button>
                    
                    {expandedModules[mod.id] && (
                      <div className="mt-2 p-3 rounded-lg bg-black/20 border border-white/5 animate-in fade-in slide-in-from-top-2 duration-200">
                        <p className="text-sm text-gray-400 leading-relaxed max-w-2xl">
                          <span className="font-bold text-gray-300">Mechanism & Purpose:</span> {mod.description}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={isActive}
                      onChange={() => toggleModule(mod.id)}
                    />
                    <div className={clsx(
                      "w-14 h-7 rounded-full peer peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-offset-2 peer-focus:ring-offset-[#05090f] transition-all duration-300",
                      isActive ? mod.bg.replace('/10', '') : "bg-gray-700",
                      "after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all",
                      isActive ? "after:translate-x-7 after:border-white" : ""
                    )}></div>
                  </label>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mb-6 flex items-center gap-4">
        <div className="h-px bg-gradient-to-r from-transparent via-[#ff4400]/50 to-transparent flex-1"></div>
        <h2 className="text-[#ff4400] font-bold tracking-[0.3em] uppercase text-sm flex items-center gap-2">
          <Radiation className="w-4 h-4" /> Restricted Arms-Grade
        </h2>
        <div className="h-px bg-gradient-to-r from-transparent via-[#ff4400]/50 to-transparent flex-1"></div>
      </div>

      <div className="space-y-4 mb-12">
        {modules.filter(m => m.tier === 'arms-grade').map((mod) => {
          const isActive = activeModules[mod.id];
          const Icon = mod.icon;
          
          return (
            <div 
              key={mod.id} 
              className={clsx(
                "border rounded-2xl p-6 transition-all duration-300 relative overflow-hidden group",
                isActive 
                  ? `bg-[#0d1117] ${mod.border} shadow-[0_0_30px_rgba(255,68,0,0.15)]` 
                  : "bg-[#0d1117]/50 border-[#ff4400]/10 hover:border-[#ff4400]/30"
              )}
            >
              {isActive && (
                <div className={clsx("absolute top-0 left-0 w-1 h-full", mod.bg.replace('/10', ''))}></div>
              )}
              
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-start gap-5">
                  <div className={clsx(
                    "p-3 rounded-xl transition-colors duration-300",
                    isActive ? mod.bg : "bg-white/5"
                  )}>
                    <Icon className={clsx("w-6 h-6", isActive ? mod.color : "text-gray-500")} />
                  </div>
                  
                  <div>
                    <h3 className={clsx(
                      "text-lg font-bold tracking-wide mb-1 transition-colors duration-300",
                      isActive ? "text-white" : "text-gray-300"
                    )}>
                      {mod.title}
                    </h3>
                    <div className={clsx(
                      "text-xs font-mono tracking-wider uppercase mb-3 transition-colors duration-300",
                      isActive ? mod.color : "text-gray-500"
                    )}>
                      {mod.subtitle}
                    </div>
                    <button 
                      onClick={() => toggleExpand(mod.id)}
                      className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors mb-2"
                    >
                      {expandedModules[mod.id] ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      {expandedModules[mod.id] ? 'Hide Details' : 'How it works'}
                    </button>
                    
                    {expandedModules[mod.id] && (
                      <div className="mt-2 p-3 rounded-lg bg-black/20 border border-white/5 animate-in fade-in slide-in-from-top-2 duration-200">
                        <p className="text-sm text-gray-400 leading-relaxed max-w-2xl">
                          <span className="font-bold text-gray-300">Mechanism & Purpose:</span> {mod.description}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={isActive}
                      onChange={() => toggleModule(mod.id)}
                    />
                    <div className={clsx(
                      "w-14 h-7 rounded-full peer peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-offset-2 peer-focus:ring-offset-[#05090f] transition-all duration-300",
                      isActive ? mod.bg.replace('/10', '') : "bg-gray-800",
                      "after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all",
                      isActive ? "after:translate-x-7 after:border-white" : ""
                    )}></div>
                  </label>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mb-6 flex items-center gap-4">
        <div className="h-px bg-gradient-to-r from-transparent via-[#ff0055]/50 to-transparent flex-1"></div>
        <h2 className="text-[#ff0055] font-bold tracking-[0.4em] uppercase text-sm flex items-center gap-2 animate-pulse">
          <TriangleAlert className="w-5 h-5" /> ZERO-DAY EXPLOITS
        </h2>
        <div className="h-px bg-gradient-to-r from-transparent via-[#ff0055]/50 to-transparent flex-1"></div>
      </div>

      <div className="space-y-4">
        {modules.filter(m => m.tier === 'zero-day').map((mod) => {
          const isActive = activeModules[mod.id];
          const Icon = mod.icon;
          
          return (
            <div 
              key={mod.id} 
              className={clsx(
                "border rounded-2xl p-6 transition-all duration-300 relative overflow-hidden group",
                isActive 
                  ? `bg-[#050505] ${mod.border} shadow-[0_0_40px_rgba(255,0,85,0.2)]` 
                  : "bg-[#050505] border-[#ff0055]/20 hover:border-[#ff0055]/40"
              )}
            >
              {isActive && (
                <div className={clsx("absolute top-0 left-0 w-1 h-full", mod.bg.replace('/10', ''))}></div>
              )}
              
              <div className="flex items-start justify-between gap-6 relative z-10">
                <div className="flex items-start gap-5">
                  <div className={clsx(
                    "p-3 rounded-xl transition-colors duration-300",
                    isActive ? mod.bg : "bg-[#ff0055]/5 group-hover:bg-[#ff0055]/10"
                  )}>
                    <Icon className={clsx("w-6 h-6", isActive ? mod.color : "text-[#ff0055]/50")} />
                  </div>
                  
                  <div>
                    <h3 className={clsx(
                      "text-lg font-bold tracking-wide mb-1 transition-colors duration-300",
                      isActive ? "text-white" : "text-gray-400"
                    )}>
                      {mod.title}
                    </h3>
                    <div className={clsx(
                      "text-xs font-mono tracking-wider uppercase mb-3 transition-colors duration-300",
                      isActive ? mod.color : "text-[#ff0055]/50"
                    )}>
                      {mod.subtitle}
                    </div>
                    <button 
                      onClick={() => toggleExpand(mod.id)}
                      className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors mb-2"
                    >
                      {expandedModules[mod.id] ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      {expandedModules[mod.id] ? 'Hide Details' : 'How it works'}
                    </button>
                    
                    {expandedModules[mod.id] && (
                      <div className="mt-2 p-3 rounded-lg bg-black/20 border border-white/5 animate-in fade-in slide-in-from-top-2 duration-200">
                        <p className="text-sm text-gray-500 leading-relaxed max-w-2xl">
                          <span className="font-bold text-gray-400">Mechanism & Purpose:</span> {mod.description}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={isActive}
                      onChange={() => toggleModule(mod.id)}
                    />
                    <div className={clsx(
                      "w-14 h-7 rounded-full peer peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-offset-2 peer-focus:ring-offset-[#05090f] transition-all duration-300",
                      isActive ? mod.bg.replace('/10', '') : "bg-gray-900 border border-[#ff0055]/30",
                      "after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all",
                      isActive ? "after:translate-x-7 after:border-white" : "after:bg-gray-400 after:border-gray-500"
                    )}></div>
                  </label>
                </div>
              </div>
              {isActive && (
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none mix-blend-overlay"></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
