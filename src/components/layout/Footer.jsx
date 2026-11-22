import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast, useTheme } from '../../context';
import { ROUTES } from '../../constants';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const toast = useToast();
  const { isDark } = useTheme();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success(`Đã đăng ký nhận thông báo mẻ lò mới cho email: ${email}`);
      setEmail('');
    }
  };

  return (
    <footer id="footer" className="w-full bg-[#f6efe7] dark:bg-[var(--dark-bg-footer)] border-t border-[#e8ded2] dark:border-[var(--dark-border-subtle)] text-[#6b584a] dark:text-[#a89887] font-sans pt-14 pb-8 transition-colors duration-300 ease-in-out">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Lưới 4 cột nội dung chính */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#e5d6c8] dark:border-[var(--dark-border-subtle)]">
          {/* Cột 1: Tuyên ngôn thương hiệu */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative h-10 w-10 shrink-0">
                <img
                  src="/images/logo_v1.png"
                  alt="Hữu Nhật Logo"
                  className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ease-in-out drop-shadow-[0_2px_8px_rgba(230,170,80,0.3)] ${
                    isDark ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                />
                <img
                  src="/images/logo_dark.png"
                  alt="Hữu Nhật Logo"
                  className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ease-in-out drop-shadow-[0_2px_8px_rgba(230,170,80,0.3)] ${
                    isDark ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
              </div>
              <span className="font-serif text-lg font-bold tracking-wider text-[#2b241e] dark:text-[#f5efe6] uppercase transition-colors duration-300 ease-in-out">
                Hữu Nhật
              </span>
            </div>

            <p className="font-serif italic text-xs leading-relaxed text-[#4a3f35] dark:text-[#d1c5b8]">
              “Ánh sáng xuyên thấu qua cốt sứ tinh khiết, đánh thức vẻ đẹp huyền diệu và tĩnh tại trong không gian.”
            </p>

            <p className="text-xs leading-relaxed text-[#756253] dark:text-[#a89887]">
              Mỗi tác phẩm tại Gốm Sứ Nghệ Thuật Hữu Nhật là sự kết tinh giữa cốt đất tinh luyện, nghệ thuật thấu quang độc bản và đôi bàn tay tài hoa của nghệ nhân Bát Tràng.
            </p>

            <div className="flex items-start gap-2 text-xs text-[#524337] dark:text-[#8a7c6f] pt-2">
              <svg
                className="w-4 h-4 text-[#c2652a] dark:text-[#d47a3e] shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>
                Xưởng chế tác: Làng lò nung Sa Thạch, Quảng Nam & Làng gốm Bát Tràng, Gia Lâm, Hà Nội
              </span>
            </div>
          </div>

          {/* Cột 2: Tác phẩm tuyển chọn */}
          <div className="space-y-3.5">
            <h4 className="font-serif font-bold text-sm text-[#2b241e] dark:text-[#f5efe6] tracking-wide uppercase border-l-2 border-[#c2652a] dark:border-[#d47a3e] pl-2.5">
              Tác Phẩm Gốm
            </h4>
            <ul className="space-y-2.5 text-xs text-[#756253] dark:text-[#a89887]">
              <li>
                <Link to={ROUTES.PRODUCTS} className="hover:text-[#c2652a] dark:hover:text-[#d47a3e] transition-colors">
                  Bình Hoa Men Tro Nham Thạch
                </Link>
              </li>
              <li>
                <Link to={ROUTES.PRODUCTS} className="hover:text-[#c2652a] dark:hover:text-[#d47a3e] transition-colors">
                  Bộ Trà Đạo Sa Thạch Nung Củi 1.300°C
                </Link>
              </li>
              <li>
                <Link to={ROUTES.PRODUCTS} className="hover:text-[#c2652a] dark:hover:text-[#d47a3e] transition-colors">
                  Đĩa Mộc Bàn Ăn Khắc Chỉ Thủ Công
                </Link>
              </li>
              <li>
                <Link to={ROUTES.PRODUCTS} className="hover:text-[#c2652a] dark:hover:text-[#d47a3e] transition-colors">
                  Điêu Khắc Gốm Tĩnh Lặng Thiền Định
                </Link>
              </li>
              <li>
                <Link to={ROUTES.PRODUCTS} className="hover:text-[#c2652a] dark:hover:text-[#d47a3e] transition-colors">
                  Phiên Bản Giới Hạn Mẻ Lò 04
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 3: Bảo hiểm & Cam kết */}
          <div className="space-y-3.5">
            <h4 className="font-serif font-bold text-sm text-[#2b241e] dark:text-[#f5efe6] tracking-wide uppercase border-l-2 border-[#c2652a] dark:border-[#d47a3e] pl-2.5">
              Bảo Hiểm & Dịch Vụ
            </h4>
            <ul className="space-y-2.5 text-xs text-[#756253] dark:text-[#a89887]">
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#c2652a] dark:bg-[#d47a3e]" />
                Đóng gói an toàn 5 lớp đệm rơm khử ẩm
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#c2652a] dark:bg-[#d47a3e]" />
                Bảo hiểm bể vỡ hoàn tiền 100% khi nhận
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#c2652a] dark:bg-[#d47a3e]" />
                Chứng nhận nghệ nhân chế tác & mã lưu ký
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#c2652a] dark:bg-[#d47a3e]" />
                Hướng dẫn bảo quản & lau chùi gốm sứ
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#c2652a] dark:bg-[#d47a3e]" />
                Đặt tác phẩm theo đơn riêng (Bespoke)
              </li>
            </ul>
          </div>

          {/* Cột 4: Form nhận tin mẻ lò mới */}
          <div className="space-y-3.5">
            <h4 className="font-serif font-bold text-sm text-[#2b241e] dark:text-[#f5efe6] tracking-wide uppercase border-l-2 border-[#c2652a] dark:border-[#d47a3e] pl-2.5">
              Mẻ Lò Sắp Tới
            </h4>
            <p className="text-xs leading-relaxed text-[#756253] dark:text-[#a89887]">
              Đăng ký để nhận thông báo sớm nhất khi mỗi mẻ lò mới khai hỏa và mở bán các tác phẩm độc bản số lượng giới hạn.
            </p>
            <form onSubmit={handleSubmit} className="space-y-2 pt-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Nhập email của bạn..."
                className="w-full bg-white dark:bg-[#1a1613] text-xs text-[#2b241e] dark:text-[#f5efe6] placeholder-[#a5836a] dark:placeholder-[#6b5d52] px-3.5 py-2.5 rounded-sm border border-[#d8c7b8] dark:border-[#2e2620] focus:border-[#c2652a] dark:focus:border-[#d47a3e] focus:ring-2 focus:ring-[#c2652a]/20 outline-none transition-all"
              />
              <button
                type="submit"
                className="w-full bg-[#c2652a] dark:bg-[#d47a3e] hover:bg-[#a8521d] dark:hover:bg-[#bd642c] text-white text-xs font-semibold py-2.5 px-4 rounded-sm transition-all duration-200 shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Đăng Ký Nhận Tin</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
            <span className="block text-[10px] text-[#9c8574] dark:text-[#6b5d52]">
              Không gửi spam. Tối đa 2 thư/tháng khi mở lò.
            </span>
          </div>
        </div>

        {/* Thanh bản quyền & chứng chỉ đáy trang */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8c7462] dark:text-[#786a5d]">
          <p>© 2024–2026 Gốm Sứ Nghệ Thuật Hữu Nhật. Bản quyền thuộc về tác phẩm gốm sứ nghệ thuật.</p>
          <div className="flex items-center gap-6 text-xs flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3f784c]"></span>
              Bảo hiểm vận chuyển 5 lớp
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c2652a] dark:bg-[#d47a3e]"></span>
              Giao hàng bọc gỗ chuyên dụng
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c27d14]"></span>
              Thanh toán bảo mật SSL
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
