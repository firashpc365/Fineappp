
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppMode } from '../../types';
import { useSettings } from '../../context/SettingsContext';
import { useTheme } from '../../context/ThemeContext';

// --- BASE LAYERS ---
const WALLPAPER_MAP: Record<string, string> = {
  default: "https://images.unsplash.com/photo-1552083974-186346191183?q=80&w=2070&auto=format&fit=crop", // Ocean (Default)
  onyx: "https://images.unsplash.com/photo-1534234828563-02511c59b52a?q=80&w=2000&auto=format&fit=crop", // Nebula
  royal: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2000&auto=format&fit=crop", // Gold
  corporate: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=3840&auto=format&fit=crop", // Building
  desert: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=3840&auto=format&fit=crop", // Sand
  circuit: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=3840&auto=format&fit=crop" // Tech
};

const THEME_DEFAULTS: Record<string, string> = {
  ocean: 'default',
  nebula: 'onyx',
  gold: 'royal',
  arctic: 'corporate', // Mapping Arctic to 'corporate' base for now, though customized texturing will change the feel
  sunset: 'desert',
  forest: 'default', // Fallback
  midnight: 'onyx',
  crimson: 'royal',
  neon: 'circuit'
};

// --- TEXTURE LAYERS (The "Glass" Overlay) ---
interface TextureConfig {
  url: string;
  blendMode: React.CSSProperties['mixBlendMode'];
  opacity: number;
  scale?: number;
}

const TEXTURE_MAP: Record<string, TextureConfig> = {
  ocean: {
    // Water Caustics / Surface Ripples
    url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=2000&auto=format&fit=crop",
    blendMode: "overlay",
    opacity: 0.4,
    scale: 1.2
  },
  nebula: {
    // Abstract Tech Grid / Digital Noise
    url: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=2000&auto=format&fit=crop",
    blendMode: "screen",
    opacity: 0.25,
    scale: 1.1
  },
  gold: {
    // Golden Bokeh / Dust Particles
    url: "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=2000&auto=format&fit=crop",
    blendMode: "color-dodge",
    opacity: 0.5,
    scale: 1.0
  },
  arctic: {
    // Frosted Ice Texture
    url: "https://images.unsplash.com/photo-1482686119689-df06dc43095c?q=80&w=2000&auto=format&fit=crop",
    blendMode: "soft-light",
    opacity: 0.6,
    scale: 1.2
  },
  // Default fallback texture (Subtle Grain/Grunge)
  default: {
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop",
    blendMode: "overlay",
    opacity: 0.15,
    scale: 1.0
  }
};

interface Background4KProps {
  mode: AppMode;
}

const Background4K: React.FC<Background4KProps> = ({ mode }) => {
  const { settings } = useSettings();
  const { theme } = useTheme();
  const [isLoaded, setIsLoaded] = useState(false);

  // 1. Determine Base Layer
  const activeWallpaperId = settings.activeWallpaper && WALLPAPER_MAP[settings.activeWallpaper] 
    ? settings.activeWallpaper 
    : THEME_DEFAULTS[theme] || 'default';
  
  const activeBaseUrl = WALLPAPER_MAP[activeWallpaperId];

  // 2. Determine Texture Layer
  const activeTexture = TEXTURE_MAP[theme] || TEXTURE_MAP['default'];

  useEffect(() => {
    setIsLoaded(false);
  }, [activeBaseUrl]);

  return (
    <div className="fixed inset-0 -z-50 h-screen w-screen overflow-hidden bg-slate-950 transition-colors duration-700">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={activeBaseUrl} // Triggers animation reset on change
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.5 } }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {/* ================= LAYER 1: BASE (THE WORLD) ================= */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.img 
              src={activeBaseUrl} 
              alt="World Layer" 
              loading="eager"
              onLoad={() => setIsLoaded(true)}
              initial={{ scale: 1.0, x: 0 }}
              animate={{ 
                scale: [1.05, 1.15], 
                x: [0, -20], // Slow Pan
                y: [0, -10]
              }}
              transition={{ 
                duration: 45, 
                ease: "linear", 
                repeat: Infinity, 
                repeatType: "mirror" 
              }}
              className={`w-full h-full object-cover transition-opacity duration-1000 ${
                isLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                willChange: "transform",
                filter: theme === 'arctic' ? "brightness(1.1)" : "brightness(0.65) contrast(1.15) saturate(1.1)"
              }}
            />
          </div>

          {/* ================= LAYER 2: TEXTURE (THE LENS) ================= */}
          {/* This layer sits on top and uses blend modes to "texture" the world below */}
          <motion.div 
            className="absolute inset-0 pointer-events-none z-0"
            style={{
              backgroundImage: `url(${activeTexture.url})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              mixBlendMode: activeTexture.blendMode,
              opacity: activeTexture.opacity,
            }}
            initial={{ scale: activeTexture.scale || 1 }}
            animate={{ 
              scale: (activeTexture.scale || 1) * 1.05,
              rotate: [0, 1] // Very subtle rotation for "floating" feeling
            }}
            transition={{
              duration: 60,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "mirror"
            }}
          />

          {/* ================= LAYER 3: ATMOSPHERE (GRADIENTS) ================= */}
          {/* Provides readability and thematic tinting */}
          <div 
            className="absolute inset-0 transition-all duration-1000 z-10"
            style={{
              background: theme === 'arctic' 
                ? 'linear-gradient(to bottom, rgba(200,230,255,0.2), rgba(255,255,255,0.05), rgba(15,23,42,0.4))'
                : 'linear-gradient(to bottom, rgba(15,23,42,0.4), rgba(15,23,42,0.8))',
              backdropFilter: `blur(${theme === 'nebula' ? '2px' : '0px'})`, // Nebula usually wants sharp stars
            }}
          />
          
          {/* Vignette for Focus */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(2,6,23,0.8)_100%)] z-20 pointer-events-none" />

        </motion.div>
      </AnimatePresence>

      {/* ================= LAYER 4: NOISE (FILM GRAIN) ================= */}
      {settings.enableNoise && (
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none mix-blend-overlay z-30"
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
        />
      )}
    </div>
  );
};

export default Background4K;
