import { useState, useEffect, useCallback } from 'react';
import type { PrestoStore } from '../types/store';
import { getStore, putStore } from '../api/client';
import useAuth from '../hooks/useAuth';
import useError from '../hooks/useError';

interface UseStoreResult {
  store: PrestoStore | null;
  loading: boolean;
  saveStore: (s: PrestoStore) => Promise<void>;
  reload: () => Promise<void>;
}

const useStore = (): UseStoreResult => {
  const { token } = useAuth();
  const { showError } = useError();
  const [store, setStore] = useState<PrestoStore | null>(null);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async (): Promise<void> => {
    if (!token) return;
    try {
      setLoading(true);
      const s = await getStore(token);
      setStore(s);
    } catch (err) {
      showError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [token, showError]);

  useEffect(() => {
    reload();
  }, [reload]);

  const saveStore = async (s: PrestoStore): Promise<void> => {
    if (!token) return;
    try {
      await putStore(token, s);
      setStore(s);
    } catch (err) {
      showError(err instanceof Error ? err.message : 'Failed to save data');
    }
  };

  return { store, loading, saveStore, reload };
};

export default useStore;
