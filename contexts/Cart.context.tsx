import { CartActions, Item } from 'components/types';
import { createContext } from 'react';

export type CartModalContextType = {
  modalVisible: boolean;
  setModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
};

export type CartContextType = {
  cart: Item[];
  cartTotal: string
};

export const CartModalContext = createContext<CartModalContextType | null>(null);
export const CartContext = createContext<CartContextType | null>(null);
export const CartDispatchContext = createContext<React.ActionDispatch<
  [
    action: {
      item: Item;
      type: CartActions;
    },
  ]
> | null>(null);
