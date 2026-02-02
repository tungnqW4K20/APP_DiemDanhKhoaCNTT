
// Thay đổi IP này thành IP máy tính của bạn (ipconfig)
const DEV_IP = "localhost"; 
const PORT = "3000";

export const API_CONFIG = {
  BASE_URL: `http://${DEV_IP}:${PORT}/api`,
  TIMEOUT: 15000, // 15 giây
};