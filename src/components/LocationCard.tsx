"use client"

import { useState, useEffect } from 'react';
import { MapPin, Clock } from 'lucide-react';

const LocationCard = () => {
  const [time, setTime] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
  };

  return (
    <div className="flex h-full w-full flex-col p-4 lg:p-2">
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-4">
            <MapPin size={20} className="text-rose-500 animate-pulse" />
            <p className="font-outfit font-medium text-sm text-zinc-600 dark:text-zinc-400 uppercase">
            WEST BENGAL, INDIA
            </p>
        </div>
        <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
      </div>

      <div className="flex h-full flex-col justify-center gap-6 relative z-10 w-full">
        <div className="flex items-center justify-between">
          <span className="text-zinc-500 text-sm">
            {mounted ? formatDate(time) : "Loading..."}
          </span>
        </div>

      <div className="relative py-4">
        <div className="flex items-baseline gap-1">
          {mounted ? (
            <>
              <span className="text-5xl font-mono font-bold text-white tabular-nums tracking-tighter">
                {formatTime(time).split(' ')[0]}
              </span>
              <span className="text-lg font-medium text-rose-500 uppercase tracking-widest ml-1">
                {formatTime(time).split(' ')[1]}
              </span>
            </>
          ) : (
            <span className="text-5xl font-mono font-bold text-transparent tabular-nums tracking-tighter">
              00:00:00
            </span>
          )}
        </div>
        
        <div className="mt-6 h-1 w-full bg-white/5 rounded-full overflow-hidden">
          <div 
            className="h-full bg-rose-500/50 transition-all duration-1000 ease-linear"
            style={{ width: mounted ? `${(time.getSeconds() / 60) * 100}%` : "0%" }}
          ></div>
        </div>
      </div>

      <div className="pt-2 border-t border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2 text-zinc-500 text-xs">
          <Clock size={12} />
          <span>Standard Time (IST)</span>
        </div>
        <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
          Live
        </span>
      </div>
    </div>
    </div>
  );
};

export default LocationCard;