import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";

type SharedFieldProps = {
  label: string;
  hint?: string;
  error?: string | readonly string[];
};

type FieldFrameProps = SharedFieldProps & {
  id: string;
  required?: boolean;
  children: (description: {
    describedBy?: string;
    invalid: boolean;
  }) => ReactNode;
};

function FieldFrame({
  id,
  label,
  hint,
  error,
  required,
  children,
}: FieldFrameProps) {
  const errors = typeof error === "string" ? [error] : (error ?? []);
  const invalid = errors.length > 0;
  const describedBy =
    [hint ? `${id}-hint` : "", invalid ? `${id}-error` : ""]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-error">
            *
          </span>
        )}
      </label>

      {children({ describedBy, invalid })}

      {hint && <p id={`${id}-hint`} className="text-sm text-base-content/75">{hint}</p>}

      {invalid && (
        <ul id={`${id}-error`} className="space-y-1 text-sm text-error">
          {errors.map((message, index) => <li key={index}>{message}</li>)}
        </ul>
      )}
    </div>
  );
}

type InputFieldProps = SharedFieldProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "aria-describedby" | "aria-invalid">;

export function InputField({
  label,
  hint,
  error,
  id,
  className = "",
  ...input
}: InputFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <FieldFrame id={fieldId} label={label} hint={hint} error={error} required={input.required}>
      {({ describedBy, invalid }) => (
        <input
          {...input}
          id={fieldId}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          className={`input w-full ${invalid ? "input-error" : ""} ${className}`}
        />
      )}
    </FieldFrame>
  );
}

type SelectFieldProps = SharedFieldProps &
  Omit<
    SelectHTMLAttributes<HTMLSelectElement>,
    "children" | "aria-describedby" | "aria-invalid"
  > & {
    options: readonly { value: string; label: string }[];
    placeholder?: string;
  };

export function SelectField({
  label,
  hint,
  error,
  id,
  options,
  placeholder,
  className = "",
  ...select
}: SelectFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const defaultValue =
    select.value === undefined
      ? (select.defaultValue ?? (placeholder && !select.multiple ? "" : undefined))
      : undefined;

  return (
    <FieldFrame id={fieldId} label={label} hint={hint} error={error} required={select.required}>
      {({ describedBy, invalid }) => (
        <select
          {...select}
          id={fieldId}
          defaultValue={defaultValue}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          className={`select w-full ${invalid ? "select-error" : ""} ${className}`}
        >
          {placeholder && !select.multiple && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      )}
    </FieldFrame>
  );
}

type TextareaFieldProps = SharedFieldProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "aria-describedby" | "aria-invalid">;

export function TextareaField({
  label,
  hint,
  error,
  id,
  className = "",
  ...textarea
}: TextareaFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <FieldFrame id={fieldId} label={label} hint={hint} error={error} required={textarea.required}>
      {({ describedBy, invalid }) => (
        <textarea
          {...textarea}
          id={fieldId}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          className={`textarea min-h-28 w-full ${invalid ? "textarea-error" : ""} ${className}`}
        />
      )}
    </FieldFrame>
  );
}

type CheckboxFieldProps = Omit<InputFieldProps, "type" | "label"> & {
  label: ReactNode;
};

export function CheckboxField({
  label,
  hint,
  error,
  id,
  className = "",
  ...input
}: CheckboxFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errors = typeof error === "string" ? [error] : (error ?? []);
  const invalid = errors.length > 0;
  const describedBy =
    [hint ? `${fieldId}-hint` : "", invalid ? `${fieldId}-error` : ""]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className="space-y-2">
      <div className="flex items-start gap-3">
        <input
          {...input}
          id={fieldId}
          type="checkbox"
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          className={`checkbox mt-0.5 shrink-0 ${invalid ? "checkbox-error" : ""} ${className}`}
        />
        <div className="text-sm font-medium">
          {typeof label === "string" ? (
            <label htmlFor={fieldId}>{label}</label>
          ) : (
            <label htmlFor={fieldId}>{label}</label>
          )}
        </div>
      </div>
      {hint && <p id={`${fieldId}-hint`} className="text-sm text-base-content/75">{hint}</p>}
      {invalid && (
        <ul id={`${fieldId}-error`} className="space-y-1 text-sm text-error">
          {errors.map((message, index) => <li key={index}>{message}</li>)}
        </ul>
      )}
    </div>
  );
}