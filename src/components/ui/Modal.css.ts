import { style } from '@vanilla-extract/css';

export const modal = style({
  padding: 0,
  border: 'none',
  backgroundColor: 'transparent',
  color: 'inherit',

  selectors: {
    '&::backdrop': {
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
  },
});
