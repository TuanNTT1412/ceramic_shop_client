import client from './client';

export const newsletterApi = {
  /**
   * Đăng ký nhận thông báo Sổ Mở Mẻ Lò (Public)
   * @param {string} email
   */
  subscribe: (email) => client.post('/newsletter/subscribe', { email }),

  /**
   * Hủy đăng ký nhận thông báo qua token (Public)
   * @param {string} token
   */
  unsubscribe: (token) => client.get('/newsletter/unsubscribe', { params: { token } }),

  /**
   * Admin lấy danh sách người đăng ký đang hoạt động
   */
  adminGetSubscribers: () => client.get('/admin/newsletter/subscribers'),

  /**
   * Admin gửi thiệp thông báo mẻ lò mới kèm sản phẩm
   * @param {{ subscriberIds: string[], productIds: string[], subject: string, message?: string }} data
   */
  adminSendNewsletter: (data) => client.post('/admin/newsletter/send', data, { timeout: 60000 }),
};
