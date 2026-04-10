import React from 'react';
import { cn } from '@/src/lib/utils';

interface LogoProps {
  variant?: 'full' | 'icon';
  theme?: 'dark' | 'light';
  className?: string;
}

export default function Logo({ variant = 'full', theme = 'dark', className }: LogoProps) {
  const primaryColor = theme === 'dark' ? '#1A1A1A' : '#FFFFFF';
  const accentColor = '#7B3F00'; // Warm Brown

  return (
    <div className={cn("flex items-center gap-3 select-none", className)}>
      {/* Icon: New Logo Image */}
      <img 
        src="https://res.cloudinary.com/do5mujy8i/image/upload/v1775818940/Untitled_design_20260410_163118_0000_v7c0tw.svg"
        alt="Kamakhya Icon"
        className={cn(
          "h-10 w-auto object-contain shrink-0",
          theme === 'light' && "brightness-0 invert"
        )}
        referrerPolicy="no-referrer"
      />

      {variant === 'full' && (
        <div className="flex flex-col">
          {/* Optional Kannada Text */}
          <span 
            className={cn(
              "font-sans text-[8px] tracking-widest opacity-40 mb-0.5",
              theme === 'dark' ? "text-ink" : "text-paper"
            )}
          >
            ಕಾಮಾಖ್ಯ ಕೋ-ಲಿವಿಂಗ್
          </span>
          <span 
            className={cn(
              "font-serif text-2xl tracking-tight leading-none font-medium",
              theme === 'dark' ? "text-ink" : "text-paper"
            )}
          >
            KAMAKHYA
          </span>
          <span 
            className={cn(
              "font-sans text-[9px] tracking-[0.4em] uppercase opacity-60 mt-0.5",
              theme === 'dark' ? "text-ink" : "text-paper"
            )}
          >
            Coliving PG
          </span>
        </div>
      )}
    </div>
  );
}
