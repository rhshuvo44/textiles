import { FieldError, Path, UseFormRegister } from "react-hook-form";

type SelectFieldProps<T extends Record<string, unknown>> = {
  register: UseFormRegister<T>;
  name: Path<T>;
  options: string[];
  placeholder: string;
  error?: FieldError;
};

const SelectField = <T extends Record<string, unknown>>({
  register,
  name,
  options,
  placeholder,
  error,
}: SelectFieldProps<T>) => {
  const selectId = name as string;
  const errorId = `${selectId}-error`;

  return (
    <div className="w-full">
      <label htmlFor={selectId} className="sr-only">
        {placeholder}
      </label>
      <select
        id={selectId}
        {...register(name, { required: `${placeholder} is required` })}
        className="select select-bordered w-full bg-base-100 text-base-content"
        aria-invalid={error ? "true" : "false"}
        aria-required="true"
        aria-describedby={error ? errorId : undefined}
        defaultValue=""
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-error text-left text-sm mt-1"
        >
          {error.message}
        </p>
      )}
    </div>
  );
};

export default SelectField;
