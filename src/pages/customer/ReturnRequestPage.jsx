import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { orderApi, returnApi } from '../../api';
import { formatCurrency, formatDate } from '../../utils/format';
import { useToast } from '../../context';
import { RETURN_REASONS, ROUTES } from '../../constants';

export const ReturnRequestPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [isLoading, setIsLoading] = useState(true);
  const [order, setOrder] = useState(null);
  const [selectedDetailId, setSelectedDetailId] = useState('');
  const [reason, setReason] = useState(RETURN_REASONS[0].value);
  const [customerNote, setCustomerNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Kết quả sau khi tạo ticket
  const [createdResult, setCreatedResult] = useState(null);

  useEffect(() => {
    if (!orderId) {
      navigate(ROUTES.MY_ORDERS);
      return;
    }

    const fetchOrder = async () => {
      try {
        setIsLoading(true);
        const res = await orderApi.getMyOrderDetail(orderId);
        const orderData = res.data?.data || res.data;
        if (!orderData) {
          toast.error('Không tìm thấy thông tin đơn hàng');
          navigate(ROUTES.MY_ORDERS);
          return;
        }

        if (orderData.orderStatus !== 'COMPLETED') {
          toast.warning('Chỉ các đơn hàng đã giao thành công mới được yêu cầu đổi trả');
          navigate(ROUTES.MY_ORDERS);
          return;
        }

        setOrder(orderData);
        // Chọn mặc định sản phẩm đầu tiên có thể đổi trả
        const firstReturnable = orderData.orderDetails?.find(
          (d) => d.product?.isReturnable === true
        );
        if (firstReturnable) {
          setSelectedDetailId(firstReturnable.id);
        } else {
          setSelectedDetailId(null);
        }
      } catch (err) {
        console.error('Lỗi khi tải chi tiết đơn hàng:', err);
        toast.error(err.response?.data?.message || 'Không thể tải đơn hàng để đổi trả');
        navigate(ROUTES.MY_ORDERS);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, navigate, toast]);

  const handleSubmitReturn = async (e) => {
    e.preventDefault();
    if (!selectedDetailId) {
      toast.error('Vui lòng chọn một tác phẩm bạn muốn yêu cầu trả');
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await returnApi.initiateReturn({
        orderId,
        orderDetailId: selectedDetailId,
        reason,
        customerNote: customerNote.trim() || undefined,
      });

      const resData = res.data?.data || res.data;
      setCreatedResult(resData);
      toast.success('Khởi tạo yêu cầu trả hàng thành công! Vui lòng quét mã QR để giám định ảnh.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Lỗi khi gửi yêu cầu đổi trả:', err);
      toast.error(err.response?.data?.message || 'Có lỗi xảy ra khi tạo yêu cầu đổi trả');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3">
        <span className="material-symbols-outlined text-4xl text-primary animate-spin">
          progress_activity
        </span>
        <p className="font-sans text-xs tracking-wider uppercase text-on-surface-variant dark:text-[#FAF3EA] font-medium">
          Đang nạp thông tin đơn hàng...
        </p>
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="min-h-screen bg-[#faf6f0] dark:bg-[var(--dark-bg-page)] py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-on-surface-variant dark:text-[#FAF3EA]">
          <Link to={ROUTES.HOME} className="hover:text-primary transition-colors">
            Trang chủ
          </Link>
          <span>/</span>
          <Link to={ROUTES.MY_ORDERS} className="hover:text-primary transition-colors">
            Đơn hàng của tôi
          </Link>
          <span>/</span>
          <span className="text-on-surface dark:text-[#FAF3EA] font-semibold">Yêu Cầu Đổi Trả & Giám Định AI</span>
        </nav>

        {/* Header Title */}
        <div className="border-b border-outline-variant/50 dark:border-[var(--dark-border)] pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-label text-xs uppercase tracking-widest text-[#8a705b] dark:text-[#c5a059] font-bold">
                Quy Trình Hậu Mãi Minh Bạch
              </span>
              <h1 className="font-headline text-2xl sm:text-3xl font-bold text-on-surface dark:text-[#FAF3EA] mt-1">
                Yêu Cầu Đổi Trả & Giám Định AI
              </h1>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-surface-container dark:bg-[var(--dark-bg-card)] border border-outline-variant/40 dark:border-[var(--dark-border)] text-xs text-on-surface-variant dark:text-[#FAF3EA] font-mono">
              Mã đơn: <span className="font-bold text-primary">{order.orderCode}</span>
            </div>
          </div>
          <p className="text-xs text-on-surface-variant dark:text-[#FAF3EA] mt-2 max-w-2xl">
            Tất cả tác phẩm gốm sứ thủ công tại Hữu Nhật đều được hỗ trợ đổi trả nếu gặp sự cố vận chuyển hoặc nứt nung. Hệ thống tích hợp AI thị giác máy tính Module 4 để phân tích vết nứt và đề xuất mức hoàn tiền minh bạch.
          </p>
        </div>

        {/* THÀNH CÔNG: ĐÃ TẠO TICKET VÀ HIỂN THỊ MÃ QR CHỤP ẢNH AI */}
        {createdResult ? (
          <div className="bg-white dark:bg-[var(--dark-bg-card)] rounded-2xl shadow-sm border border-outline-variant/40 dark:border-[var(--dark-border)] p-6 sm:p-10 space-y-8 animate-fadeIn">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto shadow-inner">
                <span className="material-symbols-outlined text-3xl">check_circle</span>
              </div>
              <h2 className="font-headline text-2xl font-bold text-on-surface dark:text-[#FAF3EA]">
                Đã Khởi Tạo Phiếu Đổi Trả Thành Công
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant dark:text-[#FAF3EA] leading-relaxed">
                Mã phiếu trả hàng của bạn là{' '}
                <strong className="text-primary font-mono text-sm px-2 py-0.5 rounded bg-primary/10">
                  {createdResult.returnRequest?.returnCode || 'RET-PENDING'}
                </strong>
                . Hãy thực hiện quét mã QR dưới đây bằng điện thoại để tiến hành chụp ảnh 4 góc tác phẩm.
              </p>
            </div>

            {/* QR Code Container */}
            <div className="max-w-md mx-auto p-6 rounded-2xl bg-[#fdfbf7] dark:bg-[var(--dark-bg-page)] border-2 border-dashed border-primary/30 flex flex-col items-center text-center space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">qr_code_scanner</span>
                Quét Mã QR Bằng Camera Điện Thoại
              </span>

              {createdResult.qrCode ? (
                <div className="p-3 bg-white dark:bg-[var(--dark-bg-card)] rounded-xl shadow-md border border-outline-variant/40 dark:border-[var(--dark-border)]">
                  <img
                    src={createdResult.qrCode}
                    alt="Mã QR Chụp Ảnh AI"
                    className="w-56 h-56 object-contain"
                  />
                </div>
              ) : (
                <div className="w-56 h-56 bg-surface-container dark:bg-[var(--dark-bg-card)] flex items-center justify-center text-xs text-on-surface-variant dark:text-[#FAF3EA]">
                  Đang tạo mã QR...
                </div>
              )}

              <p className="text-xs text-on-surface-variant dark:text-[#FAF3EA] font-mono">
                Mã tác phẩm nạp AI: <strong>{createdResult.productCode || 'B1'}</strong>
              </p>

              {/* Link trực tiếp cho máy tính / test */}
              {createdResult.captureUrl && (
                <a
                  href={createdResult.captureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-primary hover:text-primary-hover font-semibold underline underline-offset-4"
                >
                  <span>Hoặc mở trực tiếp trang chụp ảnh AI trên trình duyệt</span>
                  <span className="material-symbols-outlined text-[14px]">north_east</span>
                </a>
              )}
            </div>

            {/* Quy trình các bước */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-outline-variant/40 dark:border-[var(--dark-border)] text-xs">
              <div className="p-4 rounded-xl bg-surface-container/50 dark:bg-[var(--dark-bg-card)] border border-outline-variant/30 dark:border-[var(--dark-border)] space-y-1.5">
                <div className="font-bold text-on-surface dark:text-[#FAF3EA] flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                    1
                  </span>
                  Chụp 4 góc ảnh
                </div>
                <p className="text-on-surface-variant dark:text-[#FAF3EA] leading-relaxed">
                  Căn chỉnh bình theo khung bóng mờ AI (Trước, Sau, Trái, Phải) trên điện thoại.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface-container/50 dark:bg-[var(--dark-bg-card)] border border-outline-variant/30 dark:border-[var(--dark-border)] space-y-1.5">
                <div className="font-bold text-on-surface dark:text-[#FAF3EA] flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                    2
                  </span>
                  AI phân tích thiệt hại
                </div>
                <p className="text-on-surface-variant dark:text-[#FAF3EA] leading-relaxed">
                  Module 4 tự động phát hiện vết nứt, diện tích trầy xước và ước tính mức bồi hoàn.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface-container/50 dark:bg-[var(--dark-bg-card)] border border-outline-variant/30 dark:border-[var(--dark-border)] space-y-1.5">
                <div className="font-bold text-on-surface dark:text-[#FAF3EA] flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                    3
                  </span>
                  Xưởng duyệt hoàn tiền
                </div>
                <p className="text-on-surface-variant dark:text-[#FAF3EA] leading-relaxed">
                  Nghệ nhân xác nhận ticket và tiền sẽ được chuyển thẳng về tài khoản của bạn.
                </p>
              </div>
            </div>

            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={() => navigate(ROUTES.MY_ORDERS)}
                className="px-6 py-3 bg-primary hover:bg-primary-hover text-white text-xs font-semibold rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                <span>Quay Về Danh Sách Đơn Hàng</span>
              </button>
            </div>
          </div>
        ) : !order.orderDetails?.some((d) => d.product?.isReturnable === true) ? (
          <div className="bg-white dark:bg-[var(--dark-bg-card)] rounded-2xl shadow-sm border border-outline-variant/40 dark:border-[var(--dark-border)] p-8 sm:p-12 text-center space-y-4 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-3xl">info</span>
            </div>
            <h3 className="font-headline text-xl font-bold text-on-surface dark:text-[#FAF3EA]">
              Đơn Hàng Không Áp Dụng Đổi Trả
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant dark:text-[#FAF3EA] max-w-md mx-auto leading-relaxed">
              Các tác phẩm trong đơn hàng này thuộc danh mục tác phẩm độc bản / không hỗ trợ đổi trả theo chính sách của xưởng.
            </p>
            <button
              type="button"
              onClick={() => navigate(ROUTES.MY_ORDERS)}
              className="mt-4 px-6 py-2.5 bg-primary text-white text-xs font-semibold rounded-xl hover:bg-on-primary-fixed-variant transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              <span>Quay Về Danh Sách Đơn Hàng</span>
            </button>
          </div>
        ) : (
          /* FORM KHỞI TẠO TICKET */
          <form
            onSubmit={handleSubmitReturn}
            className="bg-white dark:bg-[var(--dark-bg-card)] rounded-2xl shadow-sm border border-outline-variant/40 dark:border-[var(--dark-border)] p-6 sm:p-8 space-y-8 animate-fadeIn"
          >
            {/* 1. Chọn tác phẩm cần đổi trả */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold font-headline">
                  1
                </span>
                <h3 className="font-headline text-lg font-bold text-on-surface dark:text-[#FAF3EA]">
                  Chọn Tác Phẩm Cần Yêu Cầu Đổi Trả
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {order.orderDetails?.map((detail) => {
                  const isReturnable = detail.product?.isReturnable === true;
                  const isSelected = selectedDetailId === detail.id;
                  const primaryImage =
                    detail.variant?.images?.find((img) => img.isPrimary)?.imageUrl ||
                    detail.variant?.images?.[0]?.imageUrl ||
                    '/images/hero-vase.jpg';

                  return (
                    <label
                      key={detail.id}
                      className={`relative flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                        !isReturnable
                          ? 'opacity-50 cursor-not-allowed bg-stone-50 border-stone-200'
                          : isSelected
                          ? 'bg-primary/5 border-primary shadow-sm'
                          : 'bg-surface dark:bg-[var(--dark-bg-page)] hover:bg-surface-container dark:hover:bg-[var(--dark-bg-card-hover)] border-outline-variant/40 dark:border-[var(--dark-border)]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="orderDetail"
                        value={detail.id}
                        disabled={!isReturnable}
                        checked={isSelected}
                        onChange={() => setSelectedDetailId(detail.id)}
                        className="text-primary focus:ring-primary h-4 w-4"
                      />

                      <img
                        src={primaryImage}
                        alt={detail.productName}
                        className="w-16 h-16 object-cover rounded-lg border border-outline-variant/30 dark:border-[var(--dark-border)] shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-headline text-sm font-semibold text-on-surface dark:text-[#FAF3EA] truncate">
                            {detail.productName}
                          </h4>
                          <span className="font-mono text-sm font-bold text-primary shrink-0">
                            {formatCurrency(detail.subTotal || detail.unitPrice * detail.quantity)}
                          </span>
                        </div>
                        <p className="text-xs text-on-surface-variant dark:text-[#FAF3EA] mt-0.5">
                          {detail.classification || 'Phiên bản tiêu chuẩn'} • SL: {detail.quantity}
                        </p>
                        {!isReturnable && (
                          <span className="inline-block mt-1 text-[11px] text-amber-700 dark:text-amber-400 font-medium italic">
                            * Tác phẩm độc bản / không thuộc diện đổi trả
                          </span>
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 2. Lý do đổi trả */}
            <div className="space-y-4 pt-4 border-t border-outline-variant/40 dark:border-[var(--dark-border)]">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold font-headline">
                  2
                </span>
                <h3 className="font-headline text-lg font-bold text-on-surface dark:text-[#FAF3EA]">
                  Lý Do Yêu Cầu Đổi Trả
                </h3>
              </div>

              <div className="space-y-2">
                {RETURN_REASONS.map((r) => (
                  <label
                    key={r.value}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${
                      reason === r.value
                        ? 'bg-primary/5 border-primary font-semibold text-on-surface dark:text-[#FAF3EA]'
                        : 'bg-surface dark:bg-[var(--dark-bg-page)] hover:bg-surface-container dark:hover:bg-[var(--dark-bg-card-hover)] border-outline-variant/40 dark:border-[var(--dark-border)] text-on-surface-variant dark:text-[#FAF3EA]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="reason"
                      value={r.value}
                      checked={reason === r.value}
                      onChange={() => setReason(r.value)}
                      className="text-primary focus:ring-primary h-4 w-4"
                    />
                    <span>{r.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* 3. Ghi chú chi tiết */}
            <div className="space-y-3 pt-4 border-t border-outline-variant/40 dark:border-[var(--dark-border)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold font-headline">
                    3
                  </span>
                  <h3 className="font-headline text-lg font-bold text-on-surface dark:text-[#FAF3EA]">
                    Mô Tả Chi Tiết Vết Hư Hại (Không bắt buộc)
                  </h3>
                </div>
              </div>

              <textarea
                rows={3}
                value={customerNote}
                onChange={(e) => setCustomerNote(e.target.value)}
                placeholder="Ví dụ: Bình gốm bị nứt nhẹ 1 đường ở vành miệng sau khi mở thùng đóng gói, nước rỉ ra ngoài..."
                className="w-full rounded-xl border border-outline-variant/50 dark:border-[var(--dark-border)] p-3.5 text-xs sm:text-sm bg-[#fdfbf7] dark:bg-[var(--dark-bg-page)] focus:bg-white dark:focus:bg-[#1c1815] focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
              />
            </div>

            {/* Actions */}
            <div className="pt-4 flex items-center justify-end gap-3 border-t border-outline-variant/40 dark:border-[var(--dark-border)]">
              <button
                type="button"
                onClick={() => navigate(ROUTES.MY_ORDERS)}
                className="px-5 py-3 rounded-xl border border-outline-variant dark:border-[var(--dark-border)] hover:bg-surface-container dark:hover:bg-[var(--dark-bg-card-hover)] text-on-surface dark:text-[#FAF3EA] text-xs font-semibold transition-all cursor-pointer"
              >
                Hủy Bỏ
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !selectedDetailId}
                className="px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover active:scale-98 text-white text-xs font-semibold shadow-md transition-all cursor-pointer disabled:opacity-50 flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="material-symbols-outlined text-[18px] animate-spin">
                      progress_activity
                    </span>
                    <span>Đang khởi tạo phiếu...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[18px]">qr_code_scanner</span>
                    <span>Tạo Phiếu & Lấy Mã Quét Giám Định AI</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ReturnRequestPage;
