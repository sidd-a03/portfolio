import { Playfair_Display, Great_Vibes } from 'next/font/google';

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: '700' 
});

const greatVibes = Great_Vibes({ 
  subsets: ['latin'],
  weight: '400' 
});

interface LogoProps {
  className?: string;
  backgroundColor?: string;
  width?: number | string;
  height?: number | string;
}

export default function Logo({ 
  className = "", 
  backgroundColor = "oklch(0.145 0 0)",
  width = 14,  // Defaulting to your original 14px size
  height = 14
}: LogoProps) {
  return (
    <span 
      className={`relative inline-flex items-center justify-center shrink-0 text-white font-bold select-none ${className}`}
      style={{ 
        width: width, 
        height: height,
        fontSize: width // This acts as the base multiplier for the 'em' units below
      }}
    >
      
      {/* The Serif 'A' - Scales to 85% of the container width */}
      <span 
        className={`${playfair.className} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 leading-none`}
        style={{ fontSize: '0.85em' }}
      >
        A
      </span>
      
      {/* The Script 'S' - Scales to 115% of the container width */}
      <span 
        className={`${greatVibes.className} absolute top-1/2 left-1/2 -translate-x-[55%] -translate-y-[45%] leading-none`}
        style={{ 
          fontSize: '1.15em',
          // The stroke also scales proportionally (approx 6% of the width)
          WebkitTextStroke: `0.06em ${backgroundColor}`,
          paintOrder: 'stroke fill'
        }}
      >
        S
      </span>
      
    </span>
  );
}