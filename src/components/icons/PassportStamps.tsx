import React from 'react';

export const getStamp = (id: string, className = 'w-10 h-10') => {
  const common = { className, viewBox: '0 0 120 120', xmlns: 'http://www.w3.org/2000/svg' } as any;

  const colorMap: Record<string, string> = {
    french: '#5B7FA6',
    german: '#B85C56',
    italian: '#6B9B6B',
    spanish: '#C48A3C',
    japanese: '#A54B4B',
    english: '#5B7FA6'
  };

  const stroke = colorMap[id] || '#0C1E36';

  // vintage circular stamp with simple landmark silhouette
  return (
    <svg {...common}>
      <circle cx="60" cy="52" r="44" fill="#FFF7F0" stroke={stroke} strokeWidth="2.2" opacity="0.95" />
      <g transform="translate(60,52)">
        {id === 'french' && (
          <g transform="translate(-0,4) scale(0.9)">
            <path d="M0 -18 L4 -2 L0 28 L-4 -2 Z" fill={stroke} />
            <rect x="-1" y="-4" width="2" height="6" fill="#EDE7DB" />
          </g>
        )}
        {id === 'german' && (
          <g transform="translate(-0,4) scale(0.95)">
            <path d="M-18 -2 L18 -2 L10 14 L-10 14 Z" fill={stroke} />
            <rect x="-6" y="-12" width="12" height="6" fill="#EDE7DB" />
          </g>
        )}
        {id === 'italian' && (
          <g transform="translate(-0,2) scale(0.9)">
            <path d="M-18 12 A30 20 0 0 1 18 12 L18 6 A30 20 0 0 0 -18 6 Z" fill={stroke} />
            <rect x="-6" y="-10" width="12" height="4" fill="#EDE7DB" />
          </g>
        )}
        {id === 'spanish' && (
          <g transform="translate(-0,4) scale(0.95)">
            <path d="M-14 -2 C-6 -16, 6 -16, 14 -2 L14 10 C6 -6, -6 -6, -14 10 Z" fill={stroke} />
          </g>
        )}
        {id === 'japanese' && (
          <g transform="translate(-0,2) scale(0.95)">
            <path d="M-16 8 L16 8 L14 2 L-14 2 Z" fill={stroke} />
            <rect x="-2" y="-14" width="4" height="6" fill="#EDE7DB" />
          </g>
        )}
        {id === 'english' && (
          <g transform="translate(-0,2) scale(0.95)">
            <rect x="-6" y="-12" width="12" height="6" fill={stroke} />
            <path d="M-10 8 L10 8 L8 2 L-8 2 Z" fill="#EDE7DB" />
          </g>
        )}
      </g>

      <text x="60" y="110" textAnchor="middle" fontSize="9" fill="#0C1E36" fontFamily="serif">{id === 'english' ? 'ENGLAND' : id === 'japanese' ? 'JAPAN' : id === 'german' ? 'GERMANY' : id === 'french' ? 'FRANCE' : id === 'italian' ? 'ITALY' : id === 'spanish' ? 'SPAIN' : id.toUpperCase()}</text>
    </svg>
  );
};

export default getStamp;
