import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, FlatList } from 'react-native';
import tocData from '../data/toc.json';
import { getBookmarks } from '../utils/storage';

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const load = async () => setBookmarks(await getBookmarks());
    const focus = navigation.addListener('focus', load);
    load();
    return focus;
  }, [navigation]);

  const goTo = (title, sections) => {
    navigation.navigate('Category', { title, sections, pdfUrl: tocData.pdfUrl });
  };

  const onSearch = (text) => {
    setQuery(text);
    const items = [];
    tocData.groups.forEach(g => {
      g.sections.forEach(s => {
        if (s.title.toLowerCase().includes(text.toLowerCase())) {
          items.push({ group: g.title, ...s });
        }
      });
    });
    setResults(items);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Emergency Preparedness Planning Guide</Text>
      <TextInput
        style={styles.search}
        placeholder="Search section titles..."
        value={query}
        onChangeText={onSearch}
      />

      {query.length > 0 ? (
        <FlatList
          data={results}
          keyExtractor={(item, idx) => item.title + idx}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() => navigation.navigate('Reader', { title: item.title, page: item.page, pdfUrl: tocData.pdfUrl })}
            >
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemSub}>Page {item.page} • {item.group}</Text>
            </TouchableOpacity>
          )}
        />
      ) : (
        <>
          <Text style={styles.sectionHeader}>Categories</Text>
          {tocData.groups.map((g) => (
            <TouchableOpacity key={g.title} style={styles.card} onPress={() => goTo(g.title, g.sections)}>
              <Text style={styles.cardTitle}>{g.title}</Text>
              <Text style={styles.cardSub}>{g.sections.length} sections</Text>
            </TouchableOpacity>
          ))}

          <Text style={styles.sectionHeader}>Your Bookmarks</Text>
          {bookmarks.length === 0 ? (
            <Text style={styles.muted}>No bookmarks yet.</Text>
          ) : (
            bookmarks.map(b => (
              <TouchableOpacity
                key={b.page + b.title}
                style={styles.item}
                onPress={() => navigation.navigate('Reader', { title: b.title, page: b.page, pdfUrl: tocData.pdfUrl })}
              >
                <Text style={styles.itemTitle}>{b.title}</Text>
                <Text style={styles.itemSub}>Page {b.page}</Text>
              </TouchableOpacity>
            ))
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  header: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  search: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 12 },
  sectionHeader: { fontSize: 16, fontWeight: '600', marginTop: 12, marginBottom: 8 },
  card: { padding: 16, borderWidth: 1, borderColor: '#eee', borderRadius: 12, marginBottom: 10, backgroundColor: '#fafafa' },
  cardTitle: { fontSize: 16, fontWeight: '600' },
  cardSub: { fontSize: 12, color: '#666', marginTop: 4 },
  item: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  itemTitle: { fontSize: 15, fontWeight: '500' },
  itemSub: { fontSize: 12, color: '#666' },
  muted: { color: '#888' }
});
