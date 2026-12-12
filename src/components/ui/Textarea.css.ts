import { style } from '@vanilla-extract/css';

import { inputBase } from './Input.css';

export const textarea = style([
  inputBase,
  {
    minHeight: '120px',
    padding: '12px',
    lineHeight: '24px',
    resize: 'vertical',
  },
]);
