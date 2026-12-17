// Expo embeds these settings in the client bundle. Never add a server secret.
const value = (process.env.EXPO_PUBLIC_API_URL || '').trim().replace(/\/+$/, '');
const secure = /^https:\/\/[^/?#@\s]+(?:\/[^?#\s]*)?$/i.test(value);
const localDev = __DEV__ && /^http:\/\/[^/?#@\s]+(?:\/[^?#\s]*)?$/i.test(value);
export const API_BASE_URL = secure || localDev ? value : '';
export const API_SETUP_MESSAGE = 'Укажите HTTPS-адрес сервера в EXPO_PUBLIC_API_URL и перезапустите Expo.';
