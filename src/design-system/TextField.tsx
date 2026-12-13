import {
  memo,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
  type ReactNode,
} from 'react';

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  hideLabel?: boolean;
}

export const TextInput = memo(function TextInput({
  label,
  id,
  hideLabel = false,
  className = '',
  ...rest
}: TextInputProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className={hideLabel ? 'sr-only' : 'block text-xs font-medium text-[#BAC9CC]'}
      >
        {label}
      </label>
      <input
        id={id}
        className={`ds-input ${hideLabel ? '' : 'mt-1.5'} w-full px-3.5 py-2.5 text-sm text-white placeholder-slate-500 ${className}`.trim()}
        {...rest}
      />
    </div>
  );
});

TextInput.displayName = 'TextInput';

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  id: string;
}

export const TextArea = memo(function TextArea({
  label,
  id,
  className = '',
  ...rest
}: TextAreaProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-[#BAC9CC]">
        {label}
      </label>
      <textarea
        id={id}
        className={`ds-input mt-1.5 w-full px-3.5 py-2.5 text-sm text-white placeholder-slate-500 ${className}`.trim()}
        {...rest}
      />
    </div>
  );
});

TextArea.displayName = 'TextArea';

export interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  id: string;
  children: ReactNode;
}

export const SelectField = memo(function SelectField({
  label,
  id,
  children,
  className = '',
  ...rest
}: SelectFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-[#BAC9CC]">
        {label}
      </label>
      <select
        id={id}
        className={`ds-input mt-1.5 w-full px-3.5 py-2.5 text-sm text-white ${className}`.trim()}
        {...rest}
      >
        {children}
      </select>
    </div>
  );
});

SelectField.displayName = 'SelectField';
