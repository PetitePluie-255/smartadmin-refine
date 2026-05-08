import cookies from "js-cookie";

const ACCESS_TOKEN = import.meta.env.VITE_ACCESS_TOKEN || "access-token";
const REFRESH_TOKEN = import.meta.env.VITE_REFRESH_TOKEN || "refresh-token";

export const tokenManager = {
  getAccessToken: () => {
    return cookies.get(ACCESS_TOKEN);
  },

  getRefreshToken: () => {
    return cookies.get(REFRESH_TOKEN);
  },

  setAccessToken: (token: string) => {
    cookies.set(ACCESS_TOKEN, token);
  },

  setRefreshToken: (token: string) => {
    cookies.set(REFRESH_TOKEN, token);
  },

  removeAccessToken: () => {
    cookies.remove(ACCESS_TOKEN);
  },

  removeRefreshToken: () => {
    cookies.remove(REFRESH_TOKEN);
  },
};