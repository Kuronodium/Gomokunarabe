import React from 'react';

export const boardContainerStyle: React.CSSProperties = {
  display: 'grid',
  gap: 4,
  width: '100%',
  height: '100%',
};

export const cellStyle: React.CSSProperties = {
  width: '100%',
  aspectRatio: '1',
  background: '#f6d8ae',
  border: '1px solid #d3b27f',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
};
