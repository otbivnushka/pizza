'use client';

import { AddressSuggestions } from 'react-dadata';
import 'react-dadata/dist/react-dadata.css';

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
