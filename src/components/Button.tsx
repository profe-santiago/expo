// Componente UI reutilizable.
// No tiene lógica de negocio — solo apariencia y comportamiento genérico.

import { TouchableOpacity, Text } from 'react-native';

interface ButtonProps {
  onPress: () => void;
  label:   string;
  disabled?: boolean;
}

export function Button({ onPress, label, disabled = false }: ButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      className={`px-4 py-2 rounded-lg ${disabled ? 'bg-gray-300' : 'bg-blue-600'}`}
    >
      <Text className="text-white font-semibold text-center">{label}</Text>
    </TouchableOpacity>
  );
}