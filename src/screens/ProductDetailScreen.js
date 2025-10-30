import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';
import { getProduct } from '../services/api';
import useCart from '../hooks/useCart';
import { formatCurrency } from '../utils/format';

export default function ProductDetailScreen({ route, navigation }) {
  const { id } = route.params || {};
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { add } = useCart();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getProduct(id)
      .then((p) => mounted && setProduct(p))
      .catch((e) => mounted && setError(e.message || 'Failed'))
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, [id]);

  if (loading) return <View style={styles.center}><ActivityIndicator /></View>;
  if (error) return <View style={styles.center}><Text style={{ color: 'red' }}>{error}</Text></View>;
  if (!product) return <View style={styles.center}><Text>Not found</Text></View>;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f6f6f6' }} contentContainerStyle={{ padding: 12 }}>
      <Image source={{ uri: product.thumbnail || product.images?.[0] }} style={styles.image} resizeMode="contain" />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>{formatCurrency(product.price)}</Text>
      <Text style={styles.desc}>{product.description}</Text>

      <TouchableOpacity style={styles.addBtn} onPress={() => { add(product, 1); navigation.navigate('Cart'); }}>
        <Text style={{ color: '#fff', fontWeight: '700' }}>Add to Cart</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  image: { width: '100%', height: 300, backgroundColor: '#fff', borderRadius: 8 },
  title: { marginTop: 12, fontSize: 20, fontWeight: '700' },
  price: { marginTop: 8, fontSize: 18, fontWeight: '800' },
  desc: { marginTop: 12, fontSize: 14, color: '#333' },
  addBtn: { marginTop: 18, backgroundColor: '#0a84ff', padding: 14, alignItems: 'center', borderRadius: 8 },
});
