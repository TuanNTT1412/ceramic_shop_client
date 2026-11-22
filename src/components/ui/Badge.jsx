import React from 'react';

/**
 * Sahara Badge / Tag Primitive
 * Variants: 'primary' | 'sand' | 'success' | 'warning' | 'danger' | 'outline'
 * Shape: 'pill' (rounded-full) | 'soft' (rounded-sm)
 * Sizes: 'sm' | 'md'
 */
export const Badge = ({
  children,
  variant = 'primary',
  shape = 'pill',
  size = 'md',
  dot = false,
  className = '',
  ...props
}) => {
  // Kiểu bo góc
  const shapeStyles = {
    pill: 'rounded-full', // Hình viên thuốc
    soft: 'rounded-sm', // Vuông mềm (8px)
  };

  // Kích thước đệm và chữ
  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 tracking-wider font-semibold',
    md: 'text-xs px-2.5 py-1 tracking-wide font-medium',
  };

  // Bảng màu Pastel nhạt & Viền mảnh chuẩn sa thạch Sahara
  const variantStyles = {
    // Cam đất nung nhạt (Độc bản, nổi bật)
    primary: 'bg-sahara-primary-light dark:bg-[#342218] text-sahara-primary dark:text-[#f0a878] border border-sahara-primary/20 dark:border-[#5a3420]',

    // Cát ấm pastel (Men tro, gốm thô, metadata)
    sand: 'bg-[#f4eee7] dark:bg-[#26201b] text-text-body dark:text-[#d1c5b8] border border-[#e8ded2] dark:border-[#3a3028]',

    // Xanh men ngọc (Đã thanh toán, hoàn tất đơn)
    success: 'bg-[#edf7f0] dark:bg-[#162a1b] text-[#3f784c] dark:text-[#6ec280] border border-[#d2edd7] dark:border-[#24482c]',

    // Vàng hoàng thổ (Chờ xử lý, mẻ lò đang nung)
    warning: 'bg-[#fff8eb] dark:bg-[#2c2212] text-[#c27d14] dark:text-[#e5a83b] border border-[#fde8c2] dark:border-[#4d3a1b]',

    // Đỏ gạch nhạt (Hết hàng, hủy đơn)
    danger: 'bg-[#fdf2f2] dark:bg-[#2c1414] text-[#b33939] dark:text-[#f07b7b] border border-[#fadad9] dark:border-[#4d2020]',

    // Nền trắng viền mảnh tối giản
    outline: 'bg-white/90 dark:bg-[#1a1613]/90 text-text-muted dark:text-[#8a7c6f] border border-sahara-border dark:border-[#2e2620] backdrop-blur-xs',
  };

  // Màu chấm tròn báo trạng thái (status dot)
  const dotColor = {
    primary: 'bg-sahara-primary',
    sand: 'bg-[#857567]',
    success: 'bg-[#3f784c]',
    warning: 'bg-[#c27d14]',
    danger: 'bg-[#b33939]',
    outline: 'bg-text-muted',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-sans uppercase select-none transition-colors ${shapeStyles[shape]} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColor[variant] || 'bg-current'}`}
        />
      )}
      {children}
    </span>
  );
};

export default Badge;
