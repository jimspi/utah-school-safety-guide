import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'BOOKMARKS_V1';

export async function getBookmarks() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export async function addBookmark(item) {
  const current = await getBookmarks();
  const exists = current.find(b => b.page === item.page && b.title === item.title);
  if (!exists) {
    const updated = [...current, { ...item, savedAt: Date.now() }];
    await AsyncStorage.setItem(KEY, JSON.stringify(updated));
  }
}

export async function removeBookmark(page) {
  const current = await getBookmarks();
  const updated = current.filter(b => b.page !== page);
  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
}
