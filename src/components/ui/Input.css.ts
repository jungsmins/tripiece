import { style } from '@vanilla-extract/css';

export const inputBase = style({
  width: '100%',
  padding: '0 12px',

  border: '1px solid #d4d4d4',
  borderRadius: '8px',
  backgroundColor: '#ffffff',

  fontSize: '15px',
  color: '#171717',

  transition: 'border-color 120ms ease-out, box-shadow 120ms ease-out',

  '::placeholder': { color: '#737373' },

  ':hover': { borderColor: '#a3a3a3' },

  ':focus-visible': {
    outline: 'none',
    borderColor: '#2563eb',
    boxShadow: '0 0 0 3px rgba(37, 99, 235, 0.2)',
  },

  ':disabled': {
    backgroundColor: '#f5f5f5',
    color: '#737373',
    cursor: 'not-allowed',
  },

  selectors: {
    '&[aria-invalid="true"]': { borderColor: '#dc2626' },
  },
});

export const input = style([inputBase, { height: '44px' }]);
