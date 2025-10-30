import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { formatCurrency } from '../utils/format';

export default function ProductCard({ product, onPress }) {
  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress && onPress(product)} activeOpacity={0.8}>
      <Image source={{ uri: product.thumbnail || product.images?.[0] }} style={styles.image} resizeMode="cover" />
      <View style={styles.info}>
        <Text numberOfLines={2} style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>{formatCurrency(product.price)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    marginVertical: 6,
    marginHorizontal: 12,
    alignItems: 'center',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 6,
    backgroundColor: '#eee',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  price: {
    marginTop: 8,
    color: '#111',
    fontWeight: '700',
  },
});
