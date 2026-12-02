import client from './client';

export const reviewApi = {
  /**
   * Lấy danh sách đánh giá của sản phẩm
   * @param {string} productId
   * @param {{ page?, limit? }} params
   */
  getReviewsByProduct: (productId, params, config) =>
    client.get(`/products/${productId}/reviews`, { ...config, params }),

  /**
   * Lấy danh sách tất cả đánh giá dành cho Admin/Staff
   * @param {{ page?, limit?, rating? }} params
   */
  getAllReviews: (params) => client.get('/reviews', { params }),

  /**
   * Khách hàng gửi đánh giá sau khi nhận hàng
   * @param {{ orderDetailId: string, rating: number, comment?: string, images?: string[] }} data
   */
  createReview: (data) => client.post('/reviews', data),

  /**
   * Khách hàng chỉnh sửa đánh giá đã gửi
   * @param {string} reviewId
   * @param {{ rating?: number, comment?: string, images?: string[] }} data
   */
  updateReview: (reviewId, data) => client.put(`/reviews/${reviewId}`, data),

  /**
   * Admin / Staff gửi phản hồi đánh giá của khách
   * @param {string} reviewId
   * @param {{ adminReply: string }} data
   */
  adminReplyReview: (reviewId, data) => client.post(`/reviews/${reviewId}/reply`, data),
};
