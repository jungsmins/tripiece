import { style } from '@vanilla-extract/css';

import { PIECE_HEIGHT, PIECE_WIDTH } from '@/constants/piece';

export const piece = style({
  position: 'absolute',
  cursor: 'grab',
  touchAction: 'none',
  userSelect: 'none',
  ':active': { cursor: 'grabbing' },
});

export const placeholder = style({
  width: PIECE_WIDTH,
  height: PIECE_HEIGHT,
  border: '1.5px dashed #d4d4d4',
  borderRadius: '14px',
});
