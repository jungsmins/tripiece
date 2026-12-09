import { style } from '@vanilla-extract/css';

import { PIECE_HEIGHT, PIECE_WIDTH } from '@/constants/piece';

const PREVIEW_SCALE = 1.8;

export const container = style({
  position: 'fixed',
  inset: 0,
  zIndex: 100,
});

export const dimmed = style({
  width: '100%',
  height: '100%',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  backgroundColor: 'rgba(0, 0, 0, 0.4)',
});

export const main = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',

  maxWidth: '1200px',
  margin: '0 auto',
  padding: '24px 32px 56px',
});

export const topBar = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',
});

export const body = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  gap: '32px',
});

export const preview = style({
  flex: '1 1 400px',
  minWidth: 0,

  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '16px',

  position: 'sticky',
  top: '24px',
});

export const previewCard = style({
  width: `calc(${PIECE_WIDTH} * ${PREVIEW_SCALE})`,
  height: `calc(${PIECE_HEIGHT} * ${PREVIEW_SCALE})`,
});

export const previewScale = style({
  width: 'max-content',
  transform: `scale(${PREVIEW_SCALE})`,
  transformOrigin: 'top left',
});

export const form = style({
  flex: '1 1 520px',
  minWidth: 0,

  display: 'flex',
  flexDirection: 'column',

  border: '1px solid #d4d4d4',
  borderRadius: '16px',
  backgroundColor: '#ffffff',
  boxShadow: '0 16px 40px rgba(0, 0, 0, 0.18)',

  overflow: 'hidden',
});

export const section = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '18px',

  padding: '24px',

  selectors: {
    '& + &': { borderTop: '1px solid #e5e5e5' },
  },
});

export const sectionHeader = style({
  display: 'flex',
  alignItems: 'baseline',
  justifyContent: 'space-between',
});

export const sectionTitle = style({
  fontSize: '16px',
  fontWeight: 700,
  color: '#171717',
});

export const fieldRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '16px',
});

export const field = style({
  flex: '1',
  minWidth: 0,

  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
});

export const label = style({
  fontSize: '13px',
  fontWeight: 500,
  color: '#404040',
});

const inputBase = style({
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

export const textarea = style([
  inputBase,
  {
    minHeight: '120px',
    padding: '12px',
    lineHeight: '24px',
    resize: 'vertical',
  },
]);

export const fieldset = style({
  margin: 0,
  padding: 0,
  border: 'none',
  minInlineSize: 0,
});

export const legend = style([
  label,
  {
    padding: 0,
    marginBottom: '6px',
  },
]);

export const durationControls = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
});

export const stepper = style({
  display: 'flex',
  alignItems: 'center',

  height: '44px',
  border: '1px solid #d4d4d4',
  borderRadius: '8px',
  backgroundColor: '#ffffff',

  overflow: 'hidden',
});

export const stepButton = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,

  width: '44px',
  height: '100%',

  color: '#171717',

  selectors: {
    '&:first-child': { borderRight: '1px solid #e5e5e5' },
    '&:last-child': { borderLeft: '1px solid #e5e5e5' },
    '&:hover': { backgroundColor: '#f5f5f5' },
    '&:focus-visible': { outlineOffset: '-2px' },
  },
});

export const stepValue = style({
  flex: 1,
  textAlign: 'center',

  fontSize: '15px',
  fontWeight: 500,
  color: '#171717',
});

export const segmented = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: '4px',

  padding: '4px',
  borderRadius: '10px',
  backgroundColor: '#f0f0f0',
});

export const segment = style({
  position: 'relative',

  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',

  height: '40px',
  borderRadius: '7px',

  fontSize: '14px',
  color: '#525252',

  cursor: 'pointer',
  transition: 'background-color 120ms ease-out',

  selectors: {
    '&:hover': { color: '#171717' },
    '&:has(input:checked)': {
      backgroundColor: '#ffffff',
      color: '#171717',
      fontWeight: 700,
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12)',
    },
    '&:has(input:focus-visible)': {
      outline: '2px solid #2563eb',
      outlineOffset: '-2px',
    },
  },
});

export const segmentInput = style({
  position: 'absolute',
  inset: 0,
  margin: 0,
  opacity: 0,
  cursor: 'pointer',
});

export const footer = style({
  display: 'flex',
  justifyContent: 'flex-end',
  gap: '8px',

  padding: '16px 24px',
});
