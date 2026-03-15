import { InputHTMLAttributes } from 'react';
import { FieldError, UseFormRegisterReturn } from 'react-hook-form';

type FormInputsProps = {
  label: string;
  error?: FieldError;
  register: UseFormRegisterReturn;
} & InputHTMLAttributes<HTMLInputElement>;

const FormInput = ({ label, placeholder, error, register, className = '', id, ...props }: FormInputsProps) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label htmlFor={id} className="font-medium text-foreground">
        {label}
      </label>

      <input
        id={id}
        {...register}
        {...props}
        placeholder={placeholder}
        className={`
          w-full p-2  rounded
          border border-border
          text-foreground
          outline-none
          hover:border-border-focus
          focus:border-border-focus
          autofill:bg-transparent
          autofill:text-foreground placeholder:text-foreground-muted
          ${error ? 'border-status-error-text ring-status-error-text' : ''}
          ${className}
        `}
      />

      {error && <p className="text-status-error-text mt-1 text-sm">{error.message}</p>}
    </div>
  );
};

export default FormInput;
