import { style, styleVariants } from '@vanilla-extract/css';

export const button = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '6px',
  flexShrink: 0,

  borderRadius: '8px',
  border: '1px solid transparent',

  fontWeight: 700,
  whiteSpace: 'nowrap',

  transition: 'background-color 120ms ease-out',

  ':disabled': { opacity: 0.4, cursor: 'not-allowed' },
});

export const size = styleVariants({
  sm: { height: '32px', padding: '0 12px', fontSize: '13px' },
  md: { height: '40px', padding: '0 16px', fontSize: '14px' },
  lg: { height: '48px', padding: '0 20px', fontSize: '16px', gap: '8px' },
});

export const variant = styleVariants({
  primary: {
    color: '#ffffff',
    backgroundColor: '#2563eb',
    selectors: {
      '&:hover:not(:disabled)': { backgroundColor: '#1d4ed8' },
      '&:active:not(:disabled)': { backgroundColor: '#1e40af' },
    },
  },
  secondary: {
    color: '#171717',
    backgroundColor: '#ffffff',
    borderColor: '#d4d4d4',
    selectors: { '&:hover:not(:disabled)': { backgroundColor: '#f5f5f5' } },
  },
  ghost: {
    color: '#404040',
    backgroundColor: 'transparent',
    selectors: { '&:hover:not(:disabled)': { backgroundColor: '#f5f5f5' } },
  },
  danger: {
    color: '#ffffff',
    backgroundColor: '#dc2626',
    selectors: { '&:hover:not(:disabled)': { backgroundColor: '#b91c1c' } },
  },
  dangerSubtle: {
    color: '#dc2626',
    backgroundColor: '#ffffff',
    borderColor: '#d4d4d4',
    selectors: { '&:hover:not(:disabled)': { backgroundColor: '#fef2f2' } },
  },
});
