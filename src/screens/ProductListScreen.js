import React, { useEffect, useState, useCallback } from 'react';
import { View, FlatList, ActivityIndicator, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import useCart from '../hooks/useCart';

const PAGE_SIZE = 10;

export default function ProductListScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const { itemCount } = useCart();

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity style={{ marginRight: 12 }} onPress={() => navigation.navigate('Cart')}>
          <Text>Cart ({itemCount})</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, itemCount]);

  const load = useCallback(async (reset = false) => {
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      const curSkip = reset ? 0 : skip;
      const res = await getProducts({ limit: PAGE_SIZE, skip: curSkip, search });
      if (reset) setProducts(res.data);
      else setProducts((p) => [...p, ...res.data]);
      setSkip((s) => (reset ? res.data.length : s + res.data.length));
      setHasMore(res.data.length === PAGE_SIZE);
    } catch (err) {
      setError(err.message || 'Failed to load');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [loading, skip, search]);

  useEffect(() => {
    // initial load
    load(true);
  }, [search]);

  const onEndReached = () => {
    if (!hasMore || loading) return;
    load(false);
  };

  const onRefresh = () => {
    setRefreshing(true);
    setSkip(0);
    load(true);
  };

  const renderItem = ({ item }) => (
    <ProductCard product={item} onPress={() => navigation.navigate('ProductDetail', { id: item.id })} />
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#f6f6f6' }}>
      <SearchBar value={search} onChange={(t) => setSearch(t)} />
      {error ? (
        <View style={styles.center}><Text style={{ color: 'red' }}>{error}</Text></View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(i) => String(i.id)}
          renderItem={renderItem}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.5}
          ListFooterComponent={loading ? <ActivityIndicator style={{ margin: 12 }} /> : null}
          refreshing={refreshing}
          onRefresh={onRefresh}
          ListEmptyComponent={!loading ? <View style={styles.center}><Text>No products found</Text></View> : null}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({ center: { padding: 20, alignItems: 'center' } });
