import {SavedArtwork} from '../types';

const DB_NAME = 'doodle-table-gallery';
const STORE_NAME = 'artworks';
const DB_VERSION = 1;
const LS_FALLBACK_KEY = 'doodle-table-gallery-fallback';

function openDB(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {keyPath: 'id'});
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => resolve(null);
  });
}

export async function listArtworks(): Promise<SavedArtwork[]> {
  const db = await openDB();
  if (!db) {
    try {
      const raw = localStorage.getItem(LS_FALLBACK_KEY);
      return raw ? (JSON.parse(raw) as SavedArtwork[]) : [];
    } catch {
      return [];
    }
  }

  return new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();
    req.onsuccess = () => {
      const items = (req.result as SavedArtwork[]) || [];
      items.sort((a, b) => b.createdAt - a.createdAt);
      resolve(items);
    };
    req.onerror = () => resolve([]);
  });
}

export async function saveArtwork(item: SavedArtwork): Promise<void> {
  const db = await openDB();
  if (!db) {
    try {
      const current = await listArtworks();
      const updated = [item, ...current].slice(0, 12);
      localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(updated));
    } catch {
      // ignore quota overflow
    }
    return;
  }

  return new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

export async function deleteArtwork(id: string): Promise<void> {
  const db = await openDB();
  if (!db) {
    try {
      const current = await listArtworks();
      const updated = current.filter((a) => a.id !== id);
      localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
    return;
  }

  return new Promise((resolve) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}
