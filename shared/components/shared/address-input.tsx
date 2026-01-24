'use client';

import dynamic from 'next/dynamic';
import 'react-dadata/dist/react-dadata.css';

const AddressSuggestions = dynamic(() => import('react-dadata').then((m) => m.AddressSuggestions), {
  ssr: false,
});

interface AddressInputProps {
  onChange?: (value?: string) => void;
}

const AddressInput: React.FC<AddressInputProps> = ({ onChange }) => {
  return (
    <AddressSuggestions
      token="9ea44e2451488dab2d9dd87fd52d54d88c5158a2"
      onChange={(data) => onChange?.(data?.value)}
    />
  );
};

export { AddressInput };
