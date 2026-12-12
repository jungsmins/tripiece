import * as styles from './Field.css';

type FieldProps = {
  label: string;
  children: React.ReactNode;
  className?: string;
};

export default function Field({ label, children, className }: FieldProps) {
  return (
    <label className={[styles.field, className].filter(Boolean).join(' ')}>
      <span className={styles.label}>{label}</span>
      {children}
    </label>
  );
}
