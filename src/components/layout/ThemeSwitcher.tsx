
import React from 'react';
import { useTheme } from "../../context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";
import { Droplets, Cpu, Crown, Snowflake, Sun, Trees, Moon, Flame, Zap } from "lucide-react";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const themes = [
    { id: 'ocean', icon: Droplets, color: 'bg-blue-500', glow: 'shadow-blue-500/50', label: 'Ocean' },
    { id: 'nebula', icon: Cpu, color: 'bg-fuchsia-500', glow: 'shadow-fuchsia-500/50', label: 'Nebula' },
    { id: 'gold', icon: Crown, color: 'bg-amber-500', glow: 'shadow-amber-500/50', label: 'Gold' },
    { id: 'arctic', icon: Snowflake, color: 'bg-sky-400', glow: 'shadow-sky-400/50', label: 'Arctic' },
    { id: 'sunset', icon: Sun, color: 'bg-orange-500', glow: 'shadow-orange-500/50', label: 'Sunset' },
    { id: 'forest', icon: Trees, color: 'bg-emerald-500', glow: 'shadow-emerald-500/50', label: 'Forest' },
    { id: 'midnight', icon: Moon, color: 'bg-indigo-500', glow: 'shadow-indigo-500/50', label: 'Midnight' },
    { id: 'crimson', icon: Flame, color: 'bg-red-500', glow: 'shadow-red-500/50', label: 'Crimson' },
    { id: 'neon', icon: Zap, color: 'bg-lime-500', glow: 'shadow-lime-500/50', label: 'Neon' },
  ];

  return (
    <div className="flex bg-slate-900/50 backdrop-blur-md p-1.5 rounded-full border border-slate-800 gap-1.5 shadow-xl overflow-x-auto custom-scrollbar max-w-[200px] md:max-w-none">
      {themes.map((t) => {
        const isActive = theme === t.id;
        return (
          <button
            key={t.id}
            onClick={() => setTheme(t.id as any)}
            className={`
              p-2.5 rounded-full transition-all relative flex items-center justify-center group outline-none shrink-0
              ${isActive ? "text-white" : "text-slate-500 hover:text-white hover:bg-white/5"}
            `}
          >
            {/* Active Indicator Background with Glow */}
            {isActive && (
              <motion.div 
                layoutId="activeTheme"
                className={`absolute inset-0 rounded-full ${t.color} shadow-lg ${t.glow}`}
                style={{ opacity: 0.2 }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            
            {/* Icon with Scale Animation */}
            <motion.div
                animate={{ scale: isActive ? 1.15 : 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="relative z-10"
            >
                <t.icon size={16} strokeWidth={isActive ? 2.5 : 2} />
            </motion.div>

            {/* Hover Tooltip */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-2.5 py-1.5 bg-slate-900/95 backdrop-blur-md text-white text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0 whitespace-nowrap pointer-events-none border border-white/10 z-50 shadow-xl uppercase tracking-widest">
              {t.label}
              {/* Arrow */}
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900/95 rotate-45 border-l border-t border-white/10" />
            </div>
          </button>
        );
      })}
    </div>
  );
}
