import type { TextareaHTMLAttributes } from 'react';

import * as styles from './Textarea.css';

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export default function Textarea({ className, ...rest }: TextareaProps) {
  return (
    <textarea
      className={[styles.textarea, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
}
