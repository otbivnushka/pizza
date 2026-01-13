'use client';
import React from 'react';
import { FormTextarea, WhiteBlock } from '..';
import { AddressInput } from '../address-input';
import { Controller, useFormContext } from 'react-hook-form';

interface CheckoutAddressFormProps {
  className?: string;
}

const CheckoutAddressForm: React.FC<CheckoutAddressFormProps> = ({ className }) => {
  const { control } = useFormContext();

  return (
    <WhiteBlock title="3. Адрес доставки" className={className}>
      <div className="flex flex-col gap-5">
        <Controller
          control={control}
          name="address"
          render={({ field }) => (
            <>
              <AddressInput onChange={field.onChange} />
            </>
          )}
        />
        <AddressInput />
        <FormTextarea name="comment" rows={5} placeholder="Комментарии" className="text-base" />
      </div>
    </WhiteBlock>
  );
};

export { CheckoutAddressForm };
