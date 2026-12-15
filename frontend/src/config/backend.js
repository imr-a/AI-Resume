const rawBackendUrl = process.env.REACT_APP_BACKEND_URL || "";

export const BACKEND_URL = rawBackendUrl.replace(/\/+$/, "");

export const buildBackendUrl = (path = "") => {
  if (!path) return BACKEND_URL || "/";
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  const normalizedPath = path.replace(/^\/+/, "");
  return BACKEND_URL ? `${BACKEND_URL}/${normalizedPath}` : `/${normalizedPath}`;
};

export const getSocketUrl = () => {
  if (BACKEND_URL) return BACKEND_URL;
  if (typeof window !== "undefined") return window.location.origin;
  return "";
};
