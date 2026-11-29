import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button, Badge } from '../../components/ui';
import { ProductCard, CategoryCard, ReviewCard } from '../../components/shared';
import { useCart, useToast } from '../../context';
import { ROUTES } from '../../constants';
import { categoryApi, productApi } from '../../api';

// 1. Dữ liệu Danh Mục Tuyển Chọn
const CATEGORIES = [
  {
    title: 'Ấm Chén Sa Thạch',
    subtitle: 'Trà Đạo Thiền Định',
    description: 'Khả năng giữ nhiệt vượt bậc, tích tụ hương trà sau nhiều năm nung dưỡng men.',
    image: '/images/cat-tra-dao.jpg',
    link: ROUTES.PRODUCTS,
  },
  {
    title: 'Bình Dáng Tỳ Bà & Men Tro',
    subtitle: 'Cắm Hoa Tĩnh Lược',
    description: 'Dáng dấp thanh tú hoài cổ kết hợp cùng bề mặt thô nhám phong vị sương gió.',
    image: '/images/cat-binh-hoa.jpg',
    link: ROUTES.PRODUCTS,
  },
  {
    title: 'Bát Đĩa Bàn Tiệc Hoàng Triều',
    subtitle: 'Ẩm Thực Tự Nhiên',
    description: 'Khắc vạch thủ công tinh xảo, men khoáng bền bỉ chịu nhiệt lò nướng và máy rửa.',
    image: '/images/cat-bat-dia.jpg',
    link: ROUTES.PRODUCTS,
  },
  {
    title: 'Tượng Thiền Điêu Khắc Mộc',
    subtitle: 'Tác Phẩm Không Gian',
    description: 'Tạo hình tối giản, khơi dậy sự tĩnh tại an nhiên nơi góc đọc sách và thiền định.',
    image: '/images/cat-tuong-thien.jpg',
    link: ROUTES.PRODUCTS,
  },
];

// 2. Dữ liệu Tác Phẩm Tiêu Biểu Xuất Lò
const FEATURED_PRODUCTS = [
  {
    id: 'ML-2401',
    code: 'ML-2401',
    name: 'Ấm Trà Thạch Vân Nung Lò Củi',
    spec: 'Dung tích 220ml • Men tro tự nhiên Quảng Nam',
    price: 2450000,
    badge: 'Độc bản nung củi',
    badgeVariant: 'primary',
    image: '/images/product-1.jpg',
  },
  {
    id: 'ML-2409',
    code: 'ML-2409',
    name: 'Bình Sa Nham Trụ Cao Dáng Mộc',
    spec: 'Cao 38cm • Đất phù sa lòng sông Thu Bồn',
    price: 4200000,
    badge: 'Men Tro Sa Mạc',
    badgeVariant: 'sand',
    image: '/images/product-2.jpg',
  },
  {
    id: 'ML-2414',
    code: 'ML-2414',
    name: 'Bộ Đĩa Mộc Vành Sóng Trầm Tích',
    spec: 'Bộ 4 món • Men rơm phong hóa sa thạch',
    price: 1850000,
    badge: 'Độc bản nung củi',
    badgeVariant: 'primary',
    image: '/images/product-3.jpg',
  },
  {
    id: 'ML-2420',
    code: 'ML-2420',
    name: 'Hũ Trữ Trà Phong Sa Nắp Kín',
    spec: 'Khử ẩm tự nhiên • Triện son nghệ nhân Bùi Hải',
    price: 1600000,
    badge: 'Men Tro Sa Mạc',
    badgeVariant: 'sand',
    image: '/images/product-4.jpg',
  },
];

// 3. Dữ liệu Đánh Giá & Lời Bình
const TESTIMONIALS = [
  {
    name: 'Trần Thiện Tuệ',
    role: 'Chủ Không Gian Trà Quán Vô Thường, Hà Nội',
    quote: 'Cầm chiếc chén sa thạch trên tay, cảm giác ấm sâu và xốp nhẹ tự nhiên như chạm vào đá cuội bên suối. Lớp men tro nham thạch làm nước trà thơm đượm hơn rất nhiều.',
    rating: 5,
    avatarLetter: 'T',
  },
  {
    name: 'KTS. Mai Hoàng Lâm',
    role: 'Sáng lập Studio Kiến Trúc Sa Mộc, TP.HCM',
    quote: 'Các dự án biệt thự phong cách hiện đại và tĩnh tại của tôi luôn tin tưởng chọn bình gốm sứ nghệ thuật của Hữu Nhật. Đóng gói 5 lớp bảo vệ chuyển phát hoàn hảo, nguyên vẹn không một vết xước.',
    rating: 5,
    avatarLetter: 'M',
  },
  {
    name: 'Lê Ngọc Diệp',
    role: 'Nhà Sưu Tập Nghệ Thuật Thủ Công Tự Nhiên',
    quote: 'Mỗi bình hoa là một độc bản không thể có chiếc thứ hai. Vết rạn men tro của lửa củi 1300 độ mang lại cái tình rất riêng mà gốm lò điện hay lò gas không thể chạm tới.',
    rating: 5,
    avatarLetter: 'L',
  },
];

export const HomePage = () => {
  const { addToCart } = useCart();
  const toast = useToast();

  const [categoriesList, setCategoriesList] = useState([]);
  const [featuredProductsList, setFeaturedProductsList] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchHomeData = async () => {
      try {
        const [catRes, prodRes] = await Promise.allSettled([
          categoryApi.getCategories(),
          productApi.getProducts({ limit: 4 }),
        ]);

        if (!isMounted) return;

        // Xử lý danh mục từ API
        if (catRes.status === 'fulfilled' && catRes.value?.data && Array.isArray(catRes.value.data) && catRes.value.data.length > 0) {
          const categoryImages = [
            '/images/cat-tra-dao.jpg',
            '/images/cat-binh-hoa.jpg',
            '/images/cat-bat-dia.jpg',
            '/images/cat-tuong-thien.jpg',
          ];
          const mappedCats = catRes.value.data.slice(0, 4).map((c, i) => ({
            title: c.name,
            subtitle: 'Gốm Sứ Nghệ Thuật',
            description: c.description || 'Chế tác thủ công tinh xảo theo tiêu chuẩn Hữu Nhật.',
            image: categoryImages[i % categoryImages.length],
            link: ROUTES.PRODUCTS,
          }));
          setCategoriesList(mappedCats);
        } else {
          setCategoriesList([]);
        }

        // Xử lý sản phẩm tiêu biểu từ API
        if (prodRes.status === 'fulfilled') {
          const raw = prodRes.value?.data;
          const pList = Array.isArray(raw) ? raw : raw?.products || [];
          if (pList.length > 0) {
            const mappedProds = pList.slice(0, 4).map((p) => {
              const primaryVariant = p.variants?.[0] || {};
              const img = primaryVariant.images?.find((im) => im.isPrimary)?.imageUrl ||
                primaryVariant.images?.[0]?.imageUrl ||
                '/images/hero-vase.jpg';

              return {
                id: p.id,
                code: `HN-${p.id.slice(-4).toUpperCase()}`,
                name: p.name,
                spec: primaryVariant.variantName || p.category?.name || 'Men tro tự nhiên',
                price: primaryVariant.price || 0,
                badge: primaryVariant.stockQuantity > 0 ? `Còn ${primaryVariant.stockQuantity} món` : 'Hết hàng',
                badgeVariant: 'primary',
                image: img && !img.includes('example.com') ? img : '/images/hero-vase.jpg',
                raw: p,
                variantId: primaryVariant.id,
                has3D: Boolean(p.has3D ?? p.glbUrl),
              };
            });
            setFeaturedProductsList(mappedProds);
          } else {
            setFeaturedProductsList([]);
          }
        }
      } catch (err) {
        console.warn('Lỗi tải dữ liệu trang chủ:', err?.message);
      } finally {
        if (isMounted) setIsLoadingData(false);
      }
    };

    fetchHomeData();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleQuickAdd = async (product) => {
    const variantId = product.variantId || product.raw?.variants?.[0]?.id;
    if (variantId) {
      await addToCart(variantId, 1);
    } else {
      toast.info(`Vui lòng mở chi tiết sản phẩm "${product.name}" để chọn biến thể.`);
    }
  };

  return (
    <div className="flex flex-col w-full bg-surface dark:bg-[var(--dark-bg-page)] font-sans transition-colors duration-300 ease-in-out">
      {/* ========================================================= */}
      {/* 1. HERO SECTION                                            */}
      {/* ========================================================= */}
      <section
        id="section-hero"
        className="relative w-full overflow-hidden bg-surface dark:bg-[var(--dark-bg-page)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(217,119,54,0.035),rgba(23,19,16,0))] py-12 md:py-20 lg:py-24 px-6 lg:px-12 transition-colors duration-300 ease-in-out"
      >
        {/* Ambient atmospheric kiln glow (nhẹ nhàng, khuếch tán êm dịu) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-80 bg-primary/[0.02] dark:bg-primary/[0.03] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/[0.015] dark:bg-primary/[0.02] rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full relative z-10">
          {/* Cột Trái: Thông điệp nghệ thuật */}
          <div className="lg:col-span-7 flex flex-col items-start z-10">
            <div className="mb-6">
              <Badge variant="sand" shape="pill" dot size="sm">
                Khai Hỏa Mùa Lò Sa Thạch 2026
              </Badge>
            </div>

            <h1 className="font-headline text-5xl sm:text-6xl lg:text-7xl font-normal text-on-surface dark:text-[#f6f0e8] tracking-normal leading-[1.15] mb-6">
              Hồn Đất Nung<br />
              Khơi Sắc Lửa Củi
            </h1>

            <p className="font-body text-base sm:text-lg text-on-surface-variant dark:text-[#ded5c8] font-normal leading-relaxed max-w-xl mb-8">
              Chưng cất tinh hoa gốm thủ công nung củi sa thạch nhiệt độ cao 1.300°C. Nơi vệt tro phong hóa tự nhiên và bàn tay nghệ nhân kiến tạo nên vẻ đẹp tĩnh tại, thô mộc vĩnh cửu.
            </p>

            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <Link to={ROUTES.PRODUCTS}>
                <Button variant="primary" size="lg" className="shadow-lg">
                  <span>Khám Phá Bộ Sưu Tập Mùa Lò</span>
                  <span className="material-symbols-outlined text-[18px]">east</span>
                </Button>
              </Link>

              <a href="#section-philosophy">
                <Button variant="outline" size="lg">
                  <span className="material-symbols-outlined text-[18px] text-primary dark:text-[#d97736]">local_fire_department</span>
                  <span>Câu Chuyện Xưởng Gốm</span>
                </Button>
              </a>
            </div>

            {/* Chỉ số bảo chứng di sản */}
            <div className="mt-10 flex items-center gap-6 text-xs text-on-surface-variant dark:text-[#a89e92]">
              <div className="flex -space-x-2">
                <span className="w-7 h-7 rounded-full bg-primary/20 dark:bg-primary/30 flex items-center justify-center text-primary dark:text-[#d97736] text-[10px] font-bold border border-white dark:border-[var(--dark-border)]">VN</span>
                <span className="w-7 h-7 rounded-full bg-secondary-container dark:bg-[var(--dark-bg-card-elevated)] flex items-center justify-center text-on-secondary-container dark:text-[#f6f0e8] text-[10px] font-bold border border-white dark:border-[var(--dark-border)]">13C</span>
                <span className="w-7 h-7 rounded-full bg-surface-container-highest dark:bg-[var(--dark-bg-card-hover)] flex items-center justify-center text-on-surface dark:text-[#f6f0e8] text-[10px] font-bold border border-white dark:border-[var(--dark-border)]">★</span>
              </div>
              <span>Được giám tuyển bởi hơn 420+ không gian trà đạo & trà thất thiền định.</span>
            </div>

          </div>

          {/* Cột Phải: Bức Tranh Mosaic Tác Phẩm */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl bg-surface-container dark:bg-[var(--dark-bg-card)] border border-outline-variant/20 dark:border-[var(--dark-border)] transition-colors duration-300 ease-in-out">
              <img
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                alt="Bình Gốm Họa Vũ Điệp Hoa"
                src="/images/hero-vase.jpg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-surface/95 dark:bg-[var(--dark-bg-card)]/95 backdrop-blur-md shadow-lg flex items-center justify-between border border-white/40 dark:border-[var(--dark-border)] transition-colors duration-300 ease-in-out">
                <div>
                  <p className="font-headline text-lg font-medium text-on-surface dark:text-[#f6f0e8]">
                    Bình Gốm Họa Vũ Điệp Hoa - Men Sa Thạch
                  </p>
                  <p className="font-label text-xs text-on-surface-variant dark:text-[#ded5c8]">
                    Mộc bản số #08 • Nung củi 72 giờ
                  </p>
                </div>
                <span className="font-headline text-base font-semibold text-primary dark:text-[#d97736]">
                  3.850.000 đ
                </span>
              </div>
            </div>

            {/* Thẻ phụ nổi bật góc dưới */}
            <div className="hidden sm:block absolute -bottom-6 -left-8 w-48 rounded-xl p-3 bg-surface-container-lowest dark:bg-[var(--dark-bg-card)] shadow-xl text-left border border-outline-variant/30 dark:border-[var(--dark-border)] transition-colors duration-300 ease-in-out">
              <div className="w-full h-24 rounded-lg overflow-hidden mb-2 bg-surface-container dark:bg-[var(--dark-bg-page)]">
                <img
                  className="w-full h-full object-cover"
                  alt="Chén Sa Mộc Men Tro"
                  src="/images/hero-cup.jpg"
                />
              </div>
              <p className="font-headline text-sm font-semibold text-on-surface dark:text-[#f6f0e8] truncate">
                Chén Sa Mộc Men Tro
              </p>
              <p className="text-[11px] text-on-surface-variant dark:text-[#ded5c8] font-medium">Đất nung Bát Tràng</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. CURATED CATEGORIES                                      */}
      {/* ========================================================= */}
      <section
        id="section-categories"
        className="w-full py-20 px-6 lg:px-12 bg-surface dark:bg-[var(--dark-bg-page)] transition-colors duration-300 ease-in-out"
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <span className="font-label text-xs uppercase tracking-widest text-[#8a705b] dark:text-[#d97736] font-semibold block mb-2">
                02 • Danh Mục Tuyển Chọn
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-normal text-on-surface dark:text-[#f6f0e8] tracking-normal">
                Nghệ Thuật Cho Từng Không Gian
              </h2>
            </div>
            <p className="font-body text-sm text-on-surface-variant dark:text-[#ded5c8] max-w-md">
              Mỗi dòng tác phẩm phản ánh một trạng thái của tĩnh lặng: từ hơi ấm của chén trà mai sương đến đường nét tôn nghiêm của bình gốm phong thủy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(categoriesList.length > 0 ? categoriesList : CATEGORIES).map((category) => (
              <CategoryCard key={category.title} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. FEATURED MASTERPIECES                                   */}
      {/* ========================================================= */}
      <section
        id="section-featured"
        className="w-full py-20 px-6 lg:px-12 bg-surface-container-low dark:bg-gradient-to-b dark:from-[#171310] dark:via-[#191512] dark:to-[#171310] transition-colors duration-300 ease-in-out"
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="font-label text-xs uppercase tracking-widest text-[#8a705b] dark:text-[#d97736] font-semibold block mb-2">
                03 • Sản Phẩm Độc Bản
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-normal text-on-surface dark:text-[#f6f0e8]">
                Tác Phẩm Tiêu Biểu Xuất Lò
              </h2>
            </div>
            <Link
              to={ROUTES.PRODUCTS}
              className="text-xs font-semibold text-primary dark:text-[#d97736] hover:text-on-primary-fixed-variant dark:hover:text-[#ea8a4b] transition-colors flex items-center gap-1 group"
            >
              <span>Xem Toàn Bộ Tác Phẩm</span>
              <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(featuredProductsList.length > 0 ? featuredProductsList : FEATURED_PRODUCTS).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickAdd={handleQuickAdd}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. STUDIO PHILOSOPHY                                       */}
      {/* ========================================================= */}
      <section
        id="section-philosophy"
        className="w-full py-20 px-6 lg:px-12 bg-surface dark:bg-[var(--dark-bg-page)] transition-colors duration-300 ease-in-out"
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="rounded-3xl bg-surface-container dark:bg-gradient-to-br dark:from-[#211c18] dark:to-[#1c1814] p-8 lg:p-16 relative overflow-hidden shadow-xs border border-outline-variant/30 dark:border-[var(--dark-border)] transition-colors duration-300 ease-in-out">
            {/* Subtle kiln ember ambient flare (dịu nhẹ) */}
            <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-primary/[0.025] blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
              <div className="lg:col-span-6 space-y-6">
                <span className="font-label text-xs uppercase tracking-widest text-[#8a705b] dark:text-[#d97736] font-bold">
                  04 • Triết Lý Lò Nung Mộc
                </span>
                <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-normal text-on-surface dark:text-[#f6f0e8] leading-tight tracking-normal">
                  Khi Đất, Nước & Lửa<br />
                  <span className="italic font-medium text-on-surface dark:text-[#f6f0e8] tracking-wide">Giao Hòa Thành Kiệt Tác</span>
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant dark:text-[#ded5c8] leading-relaxed font-light">
                  Chúng tôi không tìm kiếm sự bóng bẩy nhân tạo của các hợp chất hóa học. Tại xưởng Gốm Sứ Nghệ Thuật Hữu Nhật, cốt đất cao lanh được tuyển chọn tinh khiết và nhào luyện công phu, tạo nên độ thấu quang và phẩm cấp tuyệt mỹ.
                </p>
                <p className="text-sm sm:text-base text-on-surface-variant dark:text-[#ded5c8] leading-relaxed font-light">
                  Ngọn lửa củi đượm từ gỗ nhãn rừng nung liên tục 72 giờ không ngắt quãng ở 1.300°C. Lớp men không phải do con người vẽ lên, mà là tàn tro tự nhiên bay phủ lên bề mặt đất đỏ, hóa thành lớp áo thủy tinh tự nhiên mang sắc thái độc nhất vô nhị.
                </p>

                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-surface/70 dark:bg-[var(--dark-bg-subbox)] border border-outline-variant/30 dark:border-[var(--dark-border)] transition-colors duration-300 ease-in-out">
                    <h4 className="font-headline text-base font-semibold text-on-surface dark:text-[#f6f0e8]">
                      Vuốt Tay 100%
                    </h4>
                    <p className="text-xs text-on-surface-variant dark:text-[#ded5c8]">
                      Không dập khuôn công nghiệp, mỗi góc cạnh là dấu ấn vân tay nghệ nhân.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-surface/70 dark:bg-[var(--dark-bg-subbox)] border border-outline-variant/30 dark:border-[var(--dark-border)] transition-colors duration-300 ease-in-out">
                    <h4 className="font-headline text-base font-semibold text-on-surface dark:text-[#f6f0e8]">
                      Triện Son Chứng Chỉ
                    </h4>
                    <p className="text-xs text-on-surface-variant dark:text-[#ded5c8]">
                      Tất cả tác phẩm đều có triện khắc đáy và chứng chỉ giấy dó xuất xưởng.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#section-philosophy"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary dark:text-[#d97736] hover:text-on-primary-fixed-variant dark:hover:text-[#ea8a4b] transition-colors group"
                  >
                    <span>Tìm hiểu quy trình nung củi 7 ngày</span>
                    <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      south
                    </span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container-high dark:bg-[var(--dark-bg-card-elevated)] shadow-lg border border-outline-variant/20 dark:border-[var(--dark-border)]">
                  <img
                    className="w-full h-full object-cover"
                    alt="Nghệ nhân vuốt gốm"
                    src="/images/craftsman.jpg"
                  />
                </div>

                {/* Khối chỉ số tiến độ mẻ lò */}
                <div className="absolute -bottom-6 right-6 p-5 rounded-2xl bg-surface-container-lowest dark:bg-[var(--dark-bg-card-elevated)] shadow-2xl max-w-xs hidden sm:block border border-outline-variant/30 dark:border-[var(--dark-border)] transition-colors duration-300 ease-in-out">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary dark:text-[#d97736]">
                      <span className="material-symbols-outlined text-[18px]">local_fire_department</span>
                    </div>
                    <div>
                      <p className="font-headline text-sm font-semibold text-on-surface dark:text-[#f6f0e8]">
                        Mẻ Lò Khai Hỏa 05
                      </p>
                      <p className="text-[10px] text-outline dark:text-[#a89e92]">Thời gian nung: 72 giờ liên tục</p>
                    </div>
                  </div>
                  <div className="w-full bg-surface-container-high dark:bg-[var(--dark-bg-page)] rounded-full h-1.5 overflow-hidden">
                    <div className="bg-primary dark:bg-[#d97736] h-full w-[85%] rounded-full" />
                  </div>
                  <p className="text-[10px] text-on-surface-variant dark:text-[#ded5c8] mt-1.5 text-right font-medium">
                    85% Tác phẩm đã được đặt trước
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. TESTIMONIALS                                            */}
      {/* ========================================================= */}
      <section
        id="section-testimonials"
        className="w-full py-20 px-6 lg:px-12 bg-surface-container-low dark:bg-gradient-to-b dark:from-[#171310] dark:via-[#191512] dark:to-[#171310] transition-colors duration-300 ease-in-out"
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-label text-xs uppercase tracking-widest text-[#8a705b] dark:text-[#d97736] font-semibold block mb-2">
              05 • Lời Bình & Chiêm Nghiệm
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-normal text-on-surface dark:text-[#f6f0e8]">
              Đồng Điệu Cùng Người Yêu Gốm
            </h2>
            <p className="text-sm text-on-surface-variant dark:text-[#ded5c8] mt-3 font-light">
              Những chia sẻ chân thành từ các nghệ nhân trà đạo, nhà thiết kế nội thất và những tâm hồn trân quý vẻ đẹp mộc mạc.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
