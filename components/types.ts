export type Item = { productName: string; price: number; id: string; description: string };
export enum CartActions {
  ADD_ITEM = 'ADD_ITEM',
  REMOVE_ITEM = 'REMOVE_ITEM',
  ADD_PROMO_CODE = 'ADD_PROMO_CODE',
  REMOVE_PROMO_CODE = 'REMOVE_PROMO_CODE',
  INCREMENT = 'INCREMENT',
  DECREMENT = 'DECREMENT',
}
