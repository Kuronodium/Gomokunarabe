import React from 'react';
import { StoneProps } from './Stone.types';
import { stoneStyle } from './Stone.styles';

export const Stone: React.FC<StoneProps> = ({ color, isWinner }) => {
  return <div style={stoneStyle(color, isWinner)} />;
};
