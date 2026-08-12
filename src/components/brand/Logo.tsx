import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'full',
  size = 'md',
}) => {
  const dimensions = {
    sm: { size: 36, fontSize: 'text-base', subSize: 'text-[9px]' },
    md: { size: 48, fontSize: 'text-xl', subSize: 'text-[11px]' },
    lg: { size: 64, fontSize: 'text-3xl', subSize: 'text-[13px]' },
  };

  const dim = dimensions[size];
  const textColor = variant === 'light' ? 'text-white' : 'text-[#0C1E36]';
  const goldColor = 'text-[#B89047]';

  const crestIcon = (
    <svg
      className={`${goldColor} shrink-0`}
      style={{ width: dim.size, height: dim.size }}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="50" cy="50" r="45" strokeWidth="2.5" />
      <circle cx="50" cy="50" r="40" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M50 5 A45 45 0 0 0 50 95" strokeWidth="1" strokeDasharray="2 2" opacity="0.6"/>
      <path d="M50 5 A45 45 0 0 1 50 95" strokeWidth="1" strokeDasharray="2 2" opacity="0.6"/>
      <path d="M5 50 A45 45 0 0 0 95 50" strokeWidth="1" strokeDasharray="2 2" opacity="0.6"/>
      <path d="M5 50 A45 45 0 0 1 95 50" strokeWidth="1" strokeDasharray="2 2" opacity="0.6"/>
      <path
        d="M35 33 V48 C35 60 50 70 50 70 C50 70 65 60 65 48 V33 H35 Z"
        fill="currentColor"
        fillOpacity="0.1"
        strokeWidth="2"
      />
      <polygon
        points="50,38 52.5,43 58,43.5 54,47.5 55,53 50,50 45,53 46,47.5 42,43.5 47.5,43"
        fill="currentColor"
      />
      <path d="M22 60 C22 50 25 40 30 35" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M78 60 C78 50 75 40 70 35" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );

  if (variant === 'icon') {
    return crestIcon;
  }

  return (
    <div className={`flex items-center gap-2 select-none ${className}`}>
      {crestIcon}
      <div className="flex flex-col justify-center leading-none">
        <span className={`font-serif font-bold tracking-wide ${textColor} ${dim.fontSize}`}>
          Afflatus
        </span>
        <span className={`font-sans font-bold tracking-[0.25em] uppercase mt-0.5 ${goldColor} ${dim.subSize}`}>
          Academy
        </span>
      </div>
    </div>
  );
};
