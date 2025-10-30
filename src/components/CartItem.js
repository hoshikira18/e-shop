import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { formatCurrency } from '../utils/format';

export default function CartItem({ item, onRemove, onChangeQty }) {
  const { product, quantity } = item;
  return (
    <View style={styles.row}>
      <Image source={{ uri: product.thumbnail || product.images?.[0] }} style={styles.image} />
      <View style={styles.info}>
        <Text numberOfLines={2} style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>{formatCurrency(product.price)}</Text>
        <View style={styles.controls}>
          <TouchableOpacity style={styles.btn} onPress={() => onChangeQty(product.id, quantity - 1)}>
            <Text style={styles.btnText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qty}>{quantity}</Text>
          <TouchableOpacity style={styles.btn} onPress={() => onChangeQty(product.id, quantity + 1)}>
            <Text style={styles.btnText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.remove} onPress={() => onRemove(product.id)}>
            <Text style={{ color: '#b00' }}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', padding: 12, backgroundColor: '#fff', marginHorizontal: 12, marginVertical: 6, borderRadius: 8, alignItems: 'center' },
  image: { width: 72, height: 72, borderRadius: 6, backgroundColor: '#eee' },
  info: { flex: 1, marginLeft: 12 },
  title: { fontSize: 14, fontWeight: '600' },
  price: { marginTop: 6, fontWeight: '700' },
  controls: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  btn: { padding: 6, borderRadius: 4, backgroundColor: '#f0f0f0' },
  btnText: { fontSize: 16, width: 18, textAlign: 'center' },
  qty: { marginHorizontal: 8, minWidth: 20, textAlign: 'center' },
  remove: { marginLeft: 12 },
});
