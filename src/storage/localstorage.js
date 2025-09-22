
export const saveToStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const getFromStorage = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

export const removeFromStorage = (key) => {
  localStorage.removeItem(key);
};

export const clearStorage = () => {
  localStorage.clear();
};

export const editInStorage = (key, updater) => {
  const existingData = getFromStorage(key);
  if (existingData !== null) {
    const updatedData = updater(existingData);
    saveToStorage(key, updatedData);
    return updatedData;
  }
  return null;
};
