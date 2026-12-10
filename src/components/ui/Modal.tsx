import type { ReactNode } from 'react';

import * as styles from './Modal.css';

type ModalLabel =
  | { 'aria-label': string; 'aria-labelledby'?: never }
  | { 'aria-labelledby': string; 'aria-label'?: never };

type ModalProps = ModalLabel & {
  children: ReactNode;
  onRequestClose: () => void;
  className?: string;
};

export default function Modal({
  children,
  onRequestClose,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
}: ModalProps) {
  function handleCancel(e: React.SyntheticEvent<HTMLDialogElement>) {
    e.preventDefault();
    onRequestClose();
  }

  return (
    <dialog
      className={[styles.modal, className].filter(Boolean).join(' ')}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      onCancel={handleCancel}
      ref={node => {
        node?.showModal();

        return () => {
          node?.close();
        };
      }}
    >
      {children}
    </dialog>
  );
}
