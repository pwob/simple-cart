import { useReducer } from 'react';
import { ScrollView, Text, View, StatusBar, TouchableOpacity } from 'react-native';
import Big from 'big.js';
import { CartContext, CartDispatchContext } from 'contexts/Cart.context';
import { CartActions, Item } from './types';
import { CartModal } from './CartModal';
import { Header } from './Header';

const DATA = [
  {
    id: 'item-a',
    productName: 'Apple',
    description: 'Bunch of red apple from Japan.',
    price: 200.2,
  },
  {
    id: 'item-b',
    productName: 'Orange',
    description: 'A kilo of orange from China.',
    price: 100.75,
  },
  {
    id: 'item-c',
    productName: 'Watermelon',
    description: 'One juicy watermelon from Thailand.',
    price: 60,
  },
  {
    id: 'item-d',
    productName: 'Banana',
    description: 'Bunch of yellow banana from Indonesia.',
    price: 40,
  },
  {
    id: 'item-e',
    productName: 'Mango',
    description: 'A kilo of sweet mango from Philippines.',
    price: 250,
  },
];

function createInitialState() {
  return { cart: [], cartTotal: '0' };
}

function reducer(state: { cart: Item[] }, action: { item: Item; type: CartActions }) {
  const calculateNewTotal = (cart: Item[]) => {
    return cart.reduce((sum, item) => sum.add(new Big(item?.price || 0)), new Big(0)).toFixed(2);
  };

  switch (action.type) {
    case CartActions.INCREMENT:
    case CartActions.ADD_ITEM: {
      const cart = [...state.cart, action.item];

      return {
        ...state,
        cart,
        cartTotal: calculateNewTotal(cart),
      };
    }
    case CartActions.REMOVE_ITEM: {
      const cart = state.cart.filter(({ id }) => id !== action.item.id);

      return {
        ...state,
        cart,
        cartTotal: calculateNewTotal(cart),
      };
    }
    case CartActions.DECREMENT: {
      const itemIndex = state.cart.findLastIndex(({ id }) => id === action.item.id);
      const cart = state.cart.filter((_, index) => index !== itemIndex);

      return {
        ...state,
        cart,
        cartTotal: calculateNewTotal(cart),
      };
    }
    default:
      throw Error('Unknown action.');
  }
}

export const ItemList = () => {
  const [state, dispatch] = useReducer(reducer, {}, createInitialState);

  const addItemToCart = (item: Item) => {
    dispatch({ type: CartActions.ADD_ITEM, item });
  };

  return (
    <>
      <CartContext value={state}>
        <CartDispatchContext value={dispatch}>
          <StatusBar barStyle="dark-content" />

          {/* Header */}
          <Header />

          {/* Product List */}
          <ScrollView className="flex-1" contentContainerClassName="p-4">
            {DATA.map((product) => (
              <View key={product.id} className="mb-4 overflow-hidden rounded-xl bg-white shadow-md">
                <View className="p-6">
                  <Text className="mb-2 text-xl font-bold text-gray-800">
                    {product.productName}
                  </Text>
                  <Text className="mb-4 text-sm text-gray-600">{product.description}</Text>

                  <View className="flex-row items-center justify-between">
                    <Text className="text-2xl font-bold text-indigo-600">
                      ₱{new Big(product.price).toFixed(2)}
                    </Text>
                    <TouchableOpacity
                      className="flex-row items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 active:bg-indigo-700"
                      onPress={() => addItemToCart(product)}
                      activeOpacity={0.8}>
                      <Text className="text-sm">🛒</Text>
                      <Text className="text-sm font-medium text-white">Add to Cart</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>

          {/* Cart Modal */}
          <CartModal />
        </CartDispatchContext>
      </CartContext>
    </>
  );
};
