export const removeItemFromLocalStorage = (key) => localStorage.removeItem(key);

export const getItemFromLocalStorage = (key) => localStorage.getItem(key);

export const setItemInLocalStorage = (key, value) => localStorage.setItem(key, value);

const COLUMN_CHAR_WIDTH = 8;
const COLUMN_PADDING_BUFFER = 48;

export const calculateColumnSize = (label) => {
  if (!label || typeof label !== 'string') return 120;
  if (label.length < 5 ) return 120;
  const contentWidth = label.length * COLUMN_CHAR_WIDTH;
  return Math.round(contentWidth + COLUMN_PADDING_BUFFER);
}