export const storage = {
  /**
   * 获取本地存储
   * @param key 键名
   * @returns 值
   */
  get(key: string) {
    return localStorage.getItem(key);
  },
  /**
   * 设置本地存储
   * @param key 键名
   * @param value 值
   */
  set(key: string, value: string) {
    localStorage.setItem(key, value);
  },
  /**
   * 移除本地存储
   * @param key 键名
   */
  remove(key: string) {
    localStorage.removeItem(key);
  },
  /**
   * 清除所有本地存储
   */
  clear() {
    localStorage.clear();
  },
};
