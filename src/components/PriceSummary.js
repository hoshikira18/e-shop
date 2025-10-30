import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatCurrency } from '../utils/format';

export default function PriceSummary({ total = 0, itemCount = 0 }) {
  return (
    <View style={styles.container}>
      <Text style={styles.count}>{itemCount} item(s)</Text>
      <Text style={styles.total}>{formatCurrency(total)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, backgroundColor: '#fff', margin: 12, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  count: { fontSize: 16 },
  total: { fontSize: 18, fontWeight: '700' },
});
