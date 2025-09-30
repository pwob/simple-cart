import { useContext } from 'react';
import {
  ScrollView,
  Text,
  View,
  Modal,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import Big from 'big.js';
import {
  CartContext,
  CartContextType,
  CartDispatchContext,
  CartModalContext,
  CartModalContextType,
} from 'contexts/Cart.context';
import { CartActions, Item } from './types';
import { usePromo } from 'hooks/usePromo';

export const CartModal = () => {
  const { cart, cartTotal } = useContext(CartContext) as CartContextType;
  const { status: promoStatus, setPromoCode, promoCode, discount } = usePromo(cartTotal);

  const dispatch = useContext(CartDispatchContext);
  const { modalVisible, setModalVisible } = useContext(CartModalContext) as CartModalContextType;

  const removeItem = (item: Item) => {
    dispatch?.({ type: CartActions.REMOVE_ITEM, item });
  };

  const decrementItem = (item: Item) => {
    dispatch?.({ type: CartActions.DECREMENT, item });
  };

  const incrementItem = (item: Item) => {
    dispatch?.({ type: CartActions.INCREMENT, item });
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}>
      <View className="flex-1 justify-end bg-black/50">
        <View className="h-3/4 rounded-t-3xl bg-white">
          {/* Modal Header */}
          <View className="flex-row items-center justify-between border-b border-gray-200 p-6">
            <Text className="text-2xl font-bold text-gray-800">Shopping Cart</Text>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              className="h-10 w-10 items-center justify-center rounded-full bg-gray-100"
              activeOpacity={0.7}>
              <Text className="text-xl text-gray-600">✕</Text>
            </TouchableOpacity>
          </View>

          {/* Cart Items */}
          <ScrollView className="flex-1 p-6">
            {cart.length === 0 ? (
              <View className="items-center py-12">
                <Text className="mb-4 text-6xl">🛒</Text>
                <Text className="text-lg text-gray-500">Your cart is empty</Text>
              </View>
            ) : (
              cart
                .reduce(
                  (acc, item) => {
                    const existingItem = acc.find((i) => i.id === item.id);
                    if (existingItem) {
                      existingItem.quantity++;
                      return acc;
                    }
                    acc.push({ ...item, quantity: 1 });

                    return acc;
                  },
                  [] as (Item & { quantity: number })[]
                )
                .map((item, index) => (
                  <View key={`${item.id}-${index}`} className="border-b border-gray-100 py-4">
                    <View className="mb-3 flex-row items-start justify-between">
                      <View className="flex-1">
                        <Text className="text-lg font-semibold text-gray-800">
                          {item.productName}
                        </Text>
                        <Text className="mt-1 text-sm text-gray-500">₱{new Big(item.price).toFixed(2)} each</Text>
                      </View>
                      <Text className="text-lg font-bold text-indigo-600">
                        ₱{new Big(item.price).mul(item.quantity).toFixed(2)}
                      </Text>
                    </View>

                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center gap-3">
                        <TouchableOpacity
                          onPress={() => decrementItem(item)}
                          className="h-8 w-8 items-center justify-center rounded-lg bg-gray-200"
                          activeOpacity={0.7}>
                          <Text className="text-lg font-bold text-gray-700">−</Text>
                        </TouchableOpacity>

                        <Text className="w-8 text-center text-lg font-semibold text-gray-800">
                          {item.quantity}
                        </Text>

                        <TouchableOpacity
                          onPress={() => incrementItem(item)}
                          className="h-8 w-8 items-center justify-center rounded-lg bg-indigo-600"
                          activeOpacity={0.7}>
                          <Text className="text-lg font-bold text-white">+</Text>
                        </TouchableOpacity>
                      </View>

                      <TouchableOpacity
                        onPress={() => removeItem(item)}
                        className="rounded-lg bg-red-100 px-4 py-2"
                        activeOpacity={0.7}>
                        <Text className="text-sm font-medium text-red-600">Remove</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))
            )}
          </ScrollView>

          {cart.length > 0 && (
            <View className="border-t border-gray-200 px-6 py-4">
              <Text className="mb-2 text-sm font-semibold text-gray-600">Promo Code</Text>
              <View className="flex-row gap-2">
                <TextInput
                  className="flex-1 rounded-lg bg-gray-100 px-4 py-3 text-gray-800"
                  placeholder="Enter promo code"
                  onChangeText={(text) => setPromoCode(text)}
                  value={promoCode}
                  autoCapitalize="characters"
                />
              </View>
            </View>
          )}

          {/* Cart Total */}
          {cart.length > 0 && (
            <View className="border-t border-gray-200 bg-gray-50 p-6">
              <View className="mb-2 flex-row items-center justify-between">
                <Text className="text-base text-gray-600">Subtotal:</Text>
                <Text className="text-base text-gray-800">₱{cartTotal}</Text>
              </View>
              {promoStatus === 'success' && (
                <View className="mb-2 flex-row items-center justify-between">
                  <Text className="text-base text-green-600">Discount:</Text>
                  <Text className="text-base text-green-600">-₱{discount}</Text>
                </View>
              )}
              <View className="mb-3 flex-row items-center justify-between">
                <Text className="text-sm text-gray-600">Total Items:</Text>
                <Text className="text-sm font-bold text-gray-800">{cart.length}</Text>
              </View>
              <View className="flex-row items-center justify-between border-t border-gray-300 pt-3">
                <Text className="text-xl font-bold text-gray-800">Total:</Text>
                <Text className="text-2xl font-bold text-indigo-600">
                  ₱{new Big(cartTotal).sub(new Big(discount)).toFixed(2)}
                </Text>
              </View>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

