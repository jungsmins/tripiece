import type { InputHTMLAttributes } from 'react';

import * as styles from './Input.css';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export default function Input({ className, ...rest }: InputProps) {
  return (
    <input
      className={[styles.input, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
}
