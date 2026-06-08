const memoryFallback = new Map<string, string>();

function hasLocalStorage() {
  try {
    return typeof globalThis !== 'undefined' && typeof globalThis.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export async function getStoredItem(key: string): Promise<string | null> {
  try {
    if (hasLocalStorage()) {
      return globalThis.localStorage.getItem(key);
    }
    return memoryFallback.get(key) ?? null;
  } catch {
    return memoryFallback.get(key) ?? null;
  }
}

export async function setStoredItem(key: string, value: string): Promise<void> {
  try {
    if (hasLocalStorage()) {
      globalThis.localStorage.setItem(key, value);
      return;
    }
    memoryFallback.set(key, value);
  } catch {
    memoryFallback.set(key, value);
  }
}

export async function removeStoredItem(key: string): Promise<void> {
  try {
    if (hasLocalStorage()) {
      globalThis.localStorage.removeItem(key);
      return;
    }
    memoryFallback.delete(key);
  } catch {
    memoryFallback.delete(key);
  }
}
