import {
  useController,
  type Control,
  type FieldValues,
  type Path,
  type RegisterOptions,
} from 'react-hook-form';
import Input, { type InputProps } from '../Input/Input';

type FormFieldProps<T extends FieldValues> = Omit<
  InputProps,
  'value' | 'onChange' | 'onBlur' | 'name' | 'onClear' | 'error'
> & {
  name: Path<T>;
  control: Control<T>;
  rules?: RegisterOptions<T, Path<T>>;
};

const FormField = <T extends FieldValues>({
  name,
  control,
  rules,
  clearable,
  ...inputProps
}: FormFieldProps<T>) => {
  const {
    field: { name: fieldName, ref, value, onChange, onBlur },
    fieldState: { error },
  } = useController({ name, control, rules });

  return (
    <Input
      {...inputProps}
      clearable={clearable}
      name={fieldName}
      ref={ref}
      value={value ?? ''}
      onChange={onChange}
      onBlur={onBlur}
      onClear={() => onChange('')}
      error={error?.message}
    />
  );
};

export default FormField;
