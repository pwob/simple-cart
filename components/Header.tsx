import { useContext } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import {
  CartContext,
  CartContextType,
  CartModalContext,
  CartModalContextType,
} from 'contexts/Cart.context';

export const Header = () => {
  const { setModalVisible } = useContext(CartModalContext) as CartModalContextType;
  const { cart, cartTotal } = useContext(CartContext) as CartContextType;

  return (
    <View className="flex-row items-center justify-between bg-white px-4 py-4 shadow-sm">
      <Text className="text-2xl font-bold text-gray-800">Fresh Market</Text>
      <TouchableOpacity
        className="flex-row items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2"
        onPress={() => setModalVisible(true)}
        activeOpacity={0.8}>
        <Text className="text-lg">🛒</Text>
        <Text className="font-semibold text-white">{cart.length}</Text>
        <Text className="text-sm text-white">₱{cartTotal}</Text>
      </TouchableOpacity>
    </View>
  );
};
