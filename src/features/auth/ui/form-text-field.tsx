import { useState } from 'react';
import { useController, type Control, type FieldValues, type Path } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import type { TextInputProps } from 'react-native';

import { TextField } from '@/shared/ui/molecules/text-field';

import type { ErrorKey } from '../auth-error';

type FormTextFieldProps<Values extends FieldValues> = {
  control: Control<Values>;
  name: Path<Values>;
  label: string;
  isPassword?: boolean;
} & Pick<
  TextInputProps,
  'autoComplete' | 'keyboardType' | 'placeholder' | 'onSubmitEditing' | 'autoCapitalize' | 'maxLength'
> & {
    prefix?: string;
    /** A problem the server found with this field, shown when the form itself finds none. */
    serverErrorKey?: ErrorKey;
    invalid?: boolean;
    errorBelow?: boolean;
  };

/** Joins React Hook Form to the plain TextField and translates the schema's error key. */
export function FormTextField<Values extends FieldValues>({
  control,
  name,
  isPassword = false,
  serverErrorKey,
  ...props
}: FormTextFieldProps<Values>) {
  const { t } = useTranslation();
  const { field, fieldState } = useController({ control, name });
  // The native input owns its text. Sending each letter back to it can drop letters in fast typing.
  const [initialValue] = useState<string>(field.value);
  // Schemas only ever use error keys as messages.
  const errorKey = (fieldState.error?.message as ErrorKey | undefined) ?? serverErrorKey;

  return (
    <TextField
      {...props}
      defaultValue={initialValue}
      onChangeText={field.onChange}
      onBlur={field.onBlur}
      error={errorKey && t(errorKey)}
      secret={isPassword ? { showLabel: t('auth.show'), hideLabel: t('auth.hide') } : undefined}
    />
  );
}
