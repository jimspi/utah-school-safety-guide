import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import { WebView } from 'react-native-webview';
import * as Linking from 'expo-linking';
import { addBookmark, removeBookmark, getBookmarks } from '../utils/storage';
import { useFocusEffect } from '@react-navigation/native';

export default function ReaderScreen({ route }) {
  const { title, page, pdfUrl } = route.params;
  const [canGoBack, setCanGoBack] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [webviewRef, setWebviewRef] = useState(null);

  const pdfViewerUrl = `${pdfUrl}#page=${page}`;

  useFocusEffect(
    React.useCallback(() => {
      (async () => {
        const bms = await getBookmarks();
        setBookmarked(!!bms.find(b => b.page === page && b.title === title));
      })();
    }, [page, title])
  );

  const onBookmark = async () => {
    if (bookmarked) {
      await removeBookmark(page);
      setBookmarked(false);
    } else {
      await addBookmark({ title, page });
      setBookmarked(true);
    }
  };

  const fallbackOpen = () => {
    Alert.alert(
      'Open in Browser?',
      'If the PDF does not render on your device, open it in the default browser.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open', onPress: () => Linking.openURL(pdfViewerUrl) }
      ]
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.toolbar}>
        <Text numberOfLines={1} style={styles.title}>{title} — p.{page}</Text>
        <TouchableOpacity onPress={onBookmark} style={styles.btn}>
          <Text style={styles.btnText}>{bookmarked ? '★ Saved' : '☆ Save'}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={fallbackOpen} style={styles.btn}>
          <Text style={styles.btnText}>Open in browser</Text>
        </TouchableOpacity>
      </View>
      <WebView
        ref={setWebviewRef}
        source={{ uri: pdfViewerUrl }}
        onError={() => {
          // Some Android devices won't render PDFs in WebView
          if (Platform.OS === 'android') fallbackOpen();
        }}
        startInLoadingState
        allowsBackForwardNavigationGestures
        onNavigationStateChange={(nav) => setCanGoBack(nav.canGoBack)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff'
  },
  title: { flex: 1, fontWeight: '600' },
  btn: { paddingHorizontal: 8, paddingVertical: 6, marginLeft: 8, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, backgroundColor: '#fafafa' },
  btnText: { fontSize: 12 }
});
