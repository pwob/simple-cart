import { Text, View } from 'react-native';
import { ItemList } from './ItemList';
import { CartModalContext } from '../contexts/Cart.context';
import { useState } from 'react';

type ScreenContentProps = {
  title: string;
  path: string;
  children?: React.ReactNode;
};

export const ScreenContent = ({ title, path, children }: ScreenContentProps) => {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <CartModalContext value={{ modalVisible, setModalVisible }}>
      <Text className={styles.title}>{title}</Text>
      <View className={styles.separator} />
      <ItemList />
      {children}
    </CartModalContext>
  );
};
const styles = {
  separator: `h-[1px] my-7 w-4/5 bg-gray-200`,
  title: `text-xl font-bold`,
};
