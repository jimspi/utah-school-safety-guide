import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';

export default function CategoryScreen({ route, navigation }) {
  const { sections, pdfUrl } = route.params;

  return (
    <View style={styles.container}>
      <FlatList
        data={sections}
        keyExtractor={(item, idx) => item.title + idx}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('Reader', { title: item.title, page: item.page, pdfUrl })}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.sub}>Page {item.page}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  item: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  title: { fontSize: 15, fontWeight: '500' },
  sub: { fontSize: 12, color: '#666', marginTop: 4 }
});
