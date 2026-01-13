'use client';

import React from 'react';
import { useFormContext, useWatch, useFormState } from 'react-hook-form';
import { Textarea } from '../../ui/textarea';
import { ClearButton } from '../clear-button';
import { RequiredSymbol } from '../required-symbol';
import { ErrorText } from '../error-text';

interface Props extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
  name: string;
  label?: string;
  required?: boolean;
}

export const FormTextarea: React.FC<Props> = ({ className, name, label, required, ...props }) => {
  const { register, control, setValue } = useFormContext();

  // подписка на value (как в FormInput)
  const value = useWatch({ control, name });

  // подписка ТОЛЬКО на ошибки этого поля
  const { errors } = useFormState({ control, name });
  const errorText = errors?.[name]?.message as string | undefined;

  const onClickClear = () => {
    setValue(name, '', {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  return (
    <div className={className}>
      {label && (
        <p className="font-medium mb-2">
          {label} {required && <RequiredSymbol />}
        </p>
      )}

      <div className="relative">
        <Textarea {...register(name)} {...props} className="h-12 text-md" />

        {!!value && <ClearButton onClick={onClickClear} />}
      </div>

      {errorText && <ErrorText text={errorText} className="mt-2" />}
    </div>
  );
};
