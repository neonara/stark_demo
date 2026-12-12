'use client';
import { cloneElement, forwardRef, isValidElement, useId } from 'react';
import type { ComponentPropsWithoutRef, ReactElement, ReactNode } from 'react';
import { cx } from './cx';
import { useWriteProps } from './Button';

type FieldAria = { id: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string; 'aria-required'?: boolean };
type FieldProps = {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  children?: ReactNode | ((aria: FieldAria) => ReactNode);
  className?: string;
  labelClassName?: string;
};
/**
 * Labelled form control with an error message (react-hook-form friendly).
 *   <Field label="Nom" required error={errors.name?.message}><input {...register('name',{required:'…'})} /></Field>
 * The single child gets id, aria-invalid, aria-describedby and aria-required automatically
 * (or pass a render function: {(p) => <input {...p} />}).
 * Or use the ready-made <TextField/>, <SelectField/>, <TextareaField/> below.
 */
export default function Field({ label, hint, error, required, children, className = '', labelClassName = '' }: FieldProps) {
  const id = useId();
  const describedBy = [error ? `${id}-err` : null, hint && !error ? `${id}-hint` : null].filter(Boolean).join(' ') || undefined;
  const aria = { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy, 'aria-required': required || undefined };
  const control = typeof children === 'function' ? children(aria) : isValidElement(children) ? cloneElement(children as ReactElement<FieldAria>, aria) : children;
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className={cx('text-[13px] font-semibold text-ink', labelClassName)}>
        {label}{required ? <>{' '}<span className="text-danger" aria-hidden="true">*</span></> : null}
      </label>
      {control}
      {hint && !error ? <div id={`${id}-hint`} className="text-[12px] text-muted">{hint}</div> : null}
      {error ? <div id={`${id}-err`} role="alert" className="text-[12px] font-semibold text-danger">{error}</div> : null}
    </div>
  );
}

type FieldControlProps = {
  label?: ReactNode;
  error?: ReactNode;
  hint?: ReactNode;
  required?: boolean;
  write?: boolean;
  className?: string;
};
type TextFieldProps = FieldControlProps & Omit<ComponentPropsWithoutRef<'input'>, keyof FieldControlProps>;
type TextareaFieldProps = FieldControlProps & Omit<ComponentPropsWithoutRef<'textarea'>, keyof FieldControlProps>;
// options accept plain strings or { value, label } objects (callers pass both)
type SelectFieldProps = FieldControlProps & { placeholder?: string; options?: any[] } & Omit<ComponentPropsWithoutRef<'select'>, keyof FieldControlProps | 'placeholder'>;

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField({ label, error, hint, required, write = true, className = '', type = 'text', ...rest }, ref) {
  const guard = useWriteProps(write);
  return (
    <Field label={label} error={error} hint={hint} required={required} className={className}>
      <input ref={ref} type={type} className="field" {...guard} {...rest} />
    </Field>
  );
});
export const TextareaField = forwardRef<HTMLTextAreaElement, TextareaFieldProps>(function TextareaField({ label, error, hint, required, write = true, className = '', rows = 4, ...rest }, ref) {
  const guard = useWriteProps(write);
  return (
    <Field label={label} error={error} hint={hint} required={required} className={className}>
      <textarea ref={ref} rows={rows} className="field" {...guard} {...rest} />
    </Field>
  );
});
export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(function SelectField({ label, error, hint, required, write = true, options = [], placeholder, className = '', ...rest }, ref) {
  const guard = useWriteProps(write);
  return (
    <Field label={label} error={error} hint={hint} required={required} className={className}>
      <select ref={ref} className="field" {...guard} {...rest}>
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
      </select>
    </Field>
  );
});
