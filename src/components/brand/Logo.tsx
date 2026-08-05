import React from 'react';
import Image from 'next/image';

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
  // Height and width based on size
  const dimensions = {
    sm:  { height: 32,  width: 140 },
    md:  { height: 48,  width: 210 },
    lg:  { height: 64,  width: 280 },
  };

  const dim = dimensions[size];

  if (variant === 'icon') {
    // Show only the eagle icon portion (square crop)
    return (
      <div
        className={`relative overflow-hidden shrink-0 ${className}`}
        style={{ width: dim.height, height: dim.height }}
      >
        <Image
          src="/images/afflatus_logo.png"
          alt="Afflatus Autonomous Academy Icon"
          fill
          className="object-left object-contain"
          style={{ objectPosition: 'left center' }}
          priority
        />
      </div>
    );
  }

  return (
    <div
      className={`relative inline-block shrink-0 select-none ${variant === 'light' ? 'brightness-0 invert' : ''} ${className}`}
      style={{ height: dim.height, width: dim.width }}
    >
      <Image
        src="/images/afflatus_logo.png"
        alt="Afflatus™ Autonomous Academy of Foreign Languages"
        fill
        className="object-contain object-left"
        priority
      />
    </div>
  );
};
