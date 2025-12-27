import React from 'react';

export const stoneStyle = (color: 'BLACK' | 'WHITE', isWinner?: boolean): React.CSSProperties => ({
  width: '80%',
  height: '80%',
  borderRadius: '50%',
  background: color === 'BLACK' ? '#1f1f1f' : '#f3f3f3',
  boxShadow: isWinner ? '0 0 8px 2px #ffd700' : 'inset 0 2px 4px rgba(0,0,0,0.2)',
  transition: 'transform 120ms ease-out',
});
