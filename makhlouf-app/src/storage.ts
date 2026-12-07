import AsyncStorage from '@react-native-async-storage/async-storage';

export const load = async (k: string): Promise<any> => {
  try {
    const v = await AsyncStorage.getItem(k);
    return v ? JSON.parse(v) : null;
  } catch {
    return null;
  }
};

export const save = async (k: string, v: any): Promise<void> => {
  try {
    await AsyncStorage.setItem(k, JSON.stringify(v));
  } catch {}
};
