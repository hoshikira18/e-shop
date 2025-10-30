import React from 'react';
import { View, FlatList, Text, TouchableOpacity, StyleSheet } from 'react-native';
import useCart from '../hooks/useCart';
import CartItem from '../components/CartItem';
import PriceSummary from '../components/PriceSummary';

export default function CartScreen() {
  const { itemsArray, itemCount, total, remove, setQty, clear } = useCart();

  const renderItem = ({ item }) => (
    <CartItem item={item} onRemove={remove} onChangeQty={setQty} />
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#f6f6f6' }}>
      <FlatList
        data={itemsArray}
        keyExtractor={(i) => String(i.product.id)}
        renderItem={renderItem}
        ListEmptyComponent={<View style={styles.center}><Text>Your cart is empty</Text></View>}
      />
      <PriceSummary total={total} itemCount={itemCount} />
      <View style={styles.actions}>
        <TouchableOpacity style={styles.checkout} onPress={() => alert('Checkout placeholder')}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>Checkout</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.clear} onPress={clear}>
          <Text>Clear</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { padding: 20, alignItems: 'center' },
  actions: { flexDirection: 'row', justifyContent: 'space-between', padding: 12 },
  checkout: { backgroundColor: '#0a84ff', padding: 12, borderRadius: 8, flex: 1, alignItems: 'center', marginRight: 8 },
  clear: { padding: 12, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
});
