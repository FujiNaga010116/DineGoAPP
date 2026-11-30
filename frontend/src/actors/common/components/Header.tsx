// ==============================================================================
// DineGo Frontend — Customer Storefront Header (Consumer E-Commerce Layout)
// Strictly Customer-only navigation (No cross-role switcher clutter)
// Fixed horizontal overflow so right-side profile & dropdown never clip
// ==============================================================================

import React, { useEffect, useRef, useState } from 'react';
import {
  ShoppingBag,
  MapPin,
  ChevronDown,
  LogOut,
  User as UserIcon,
  ClipboardList,
  Receipt,
  ShieldCheck,
  Store,
  Bike,
} from 'lucide-react';
import { useCart } from '../../../context/CartContext';
import type { Role, User } from '../../../types';
import { NotificationBell } from './NotificationBell';

export type NavTab =
  | 'home'
  | 'restaurant'
  | 'checkout'
  | 'orders'
  | 'catering'
  | 'group-order'
  | 'vouchers'
  | 'ai-guide'
  | 'tracking'
  | 'customer-profile'
  | 'dashboard'
  // Merchant Portal Tabs
  | 'merchant-orders'
  | 'merchant-menu'
  | 'merchant-vouchers'
  | 'merchant-catering'
  | 'merchant-analytics'
  | 'merchant-kyc'
  // Driver Portal Tabs
  | 'driver-orders'
  | 'driver-map'
  | 'driver-history'
  | 'driver-earnings'
  | 'driver-profile'
  // Admin Portal Tabs
  | 'admin-overview'
  | 'admin-merchants'
  | 'admin-drivers'
  | 'admin-users'
  | 'admin-complaints'
  | 'admin-reconciliation'
  | 'admin-vouchers'
  | 'admin-knowledge'
  | 'admin-settings';

interface HeaderProps {
  currentTab: NavTab;
  onNavigate: (tab: NavTab) => void;
  onOpenCustomerInvoices?: () => void;
  currentUser: User | null;
  onOpenAuthModal: (mode?: 'login' | 'register', targetRole?: Role) => void;
  onLogout: () => void;
  onOpenMerchantRegisterModal?: () => void;
  activeOrdersCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onNavigate,
  onOpenCustomerInvoices,
  currentUser,
  onOpenAuthModal,
  onLogout,
}) => {
  const { cartCount, cart } = useCart();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState(
    currentUser?.address || '123 Nguyễn Huệ, P. Bến Nghé, Quận 1, TP. HCM',
  );
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<NavTab | null>(null);
  const navTrackRef = useRef<HTMLElement | null>(null);
  const navBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [navIndicator, setNavIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  useEffect(() => {
    const updateIndicator = () => {
      const track = navTrackRef.current;
      const activeKey =
        currentTab === 'restaurant'
          ? 'home'
          : (['home', 'catering', 'group-order', 'vouchers', 'tracking', 'orders'].includes(currentTab)
              ? currentTab
              : null);
      if (!track || !activeKey) {
        setNavIndicator((prev) => ({ ...prev, ready: false }));
        return;
      }
      const btn = navBtnRefs.current[activeKey];
      if (!btn) {
        setNavIndicator((prev) => ({ ...prev, ready: false }));
        return;
      }
      setNavIndicator({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
        ready: true,
      });
    };

    const rafId = window.requestAnimationFrame(updateIndicator);
    window.addEventListener('resize', updateIndicator);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [currentTab]);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: '#FFFFFF',
        borderBottom: '1px solid #E2E8F0',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      {/* Main Customer Navigation Bar */}
      <div
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: 66,
          gap: 14,
          boxSizing: 'border-box',
          width: '100%',
        }}
      >
        {/* Brand Wordmark */}
        <div
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}
          onClick={() => onNavigate('home')}
        >
          <img
            src="/images/dinego-logo.png"
            alt="DineGo Logo"
            style={{
              width: 50,
              height: 50,
              objectFit: 'contain',
              flexShrink: 0,
            }}
          />
          <div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0F172A', letterSpacing: -0.6, lineHeight: 1 }}>
              Dine<span style={{ color: '#00B14F' }}>Go</span>
            </div>
            <div style={{ fontSize: '0.6rem', fontWeight: 700, color: '#64748B', letterSpacing: 0.4, marginTop: 2 }}>
              GIAO ĐỒ ĂN & ĐẶT TIỆC
            </div>
          </div>
        </div>

        {/* Navigation Links (Responsive, scrollable without forcing container overflow) */}
        <nav
          ref={navTrackRef}
          aria-label="Điều hướng chính"
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            height: 44,
            padding: '0 4px',
            flex: 1,
            minWidth: 0,
            justifyContent: 'center',
            overflowX: 'auto',
            scrollbarWidth: 'none',
          }}
        >
          {/* Sliding Soft-Glass Active Pill */}
          {navIndicator.ready && (
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 3,
                bottom: 3,
                left: navIndicator.left,
                width: navIndicator.width,
                borderRadius: 999,
                background:
                  'linear-gradient(135deg, rgba(236, 253, 245, 0.96) 0%, rgba(209, 250, 229, 0.72) 100%)',
                border: '1px solid rgba(0, 177, 79, 0.24)',
                boxShadow:
                  'inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 2px 8px rgba(0, 177, 79, 0.1)',
                transition:
                  'left 0.32s cubic-bezier(0.22, 1, 0.36, 1), width 0.32s cubic-bezier(0.22, 1, 0.36, 1)',
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />
          )}

          {[
            { id: 'home' as NavTab, label: 'Đặt đồ ăn', activeMatch: ['home', 'restaurant'] },
            { id: 'catering' as NavTab, label: 'Đặt tiệc lưu động', activeMatch: ['catering'] },
            { id: 'group-order' as NavTab, label: 'Đặt đơn nhóm', activeMatch: ['group-order'] },
            { id: 'vouchers' as NavTab, label: 'Săn Voucher', activeMatch: ['vouchers'], badge: 'Hot' },
            { id: 'tracking' as NavTab, label: 'Theo dõi đơn', activeMatch: ['tracking'] },
            { id: 'orders' as NavTab, label: 'Đơn hàng', activeMatch: ['orders'], requiresAuth: true },
          ].map((item) => {
            const isActive = item.activeMatch.includes(currentTab);
            const isHovered = hoveredNav === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  navBtnRefs.current[item.id] = el;
                }}
                type="button"
                onClick={() => {
                  if (item.requiresAuth && !currentUser) {
                    onOpenAuthModal('login', 'CUSTOMER');
                  } else {
                    onNavigate(item.id);
                  }
                }}
                onMouseEnter={() => setHoveredNav(item.id)}
                onMouseLeave={() => setHoveredNav(null)}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  height: 36,
                  padding: '0 12px',
                  background: !isActive && isHovered ? 'rgba(0, 177, 79, 0.06)' : 'transparent',
                  color: isActive ? '#009643' : isHovered ? '#00B14F' : '#334155',
                  fontWeight: isActive ? 700 : 600,
                  fontSize: '0.84rem',
                  borderRadius: 999,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  cursor: 'pointer',
                  transition: 'color 0.18s ease, background 0.18s ease',
                }}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    style={{
                      background: 'linear-gradient(135deg, #FF5722 0%, #EA580C 100%)',
                      color: '#FFFFFF',
                      fontSize: '0.62rem',
                      fontWeight: 800,
                      padding: '1px 6px',
                      borderRadius: 999,
                      lineHeight: 1.35,
                      letterSpacing: '0.02em',
                      boxShadow: '0 2px 5px rgba(234, 88, 12, 0.25)',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Section: Notifications, Cart & User Account */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          {currentUser && (
            <NotificationBell
              actorRole="CUSTOMER"
              userId={currentUser.id}
              actorDisplayName={currentUser.fullName || 'Thực khách'}
              onNavigate={onNavigate}
              variant="light"
            />
          )}

          <button
            onClick={() => onNavigate('checkout')}
            title="Giỏ hàng"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              padding: '8px 13px',
              borderRadius: 8,
              background: cartCount > 0 ? '#00B14F' : '#F1F5F9',
              color: cartCount > 0 ? '#FFFFFF' : '#0F172A',
              fontWeight: 700,
              fontSize: '0.84rem',
              fontVariantNumeric: 'tabular-nums',
              whiteSpace: 'nowrap',
            }}
          >
            <ShoppingBag size={15} />
            <span>Giỏ hàng ({cartCount})</span>
            {cart.subtotal > 0 && (
              <span style={{ borderLeft: '1px solid rgba(255,255,255,0.35)', paddingLeft: 7 }}>
                {cart.subtotal.toLocaleString('vi-VN')}đ
              </span>
            )}
          </button>

          {!currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                onClick={() => onOpenAuthModal('login', 'CUSTOMER')}
                style={{
                  padding: '8px 14px',
                  borderRadius: 8,
                  background: '#FFFFFF',
                  border: '1px solid #CBD5E1',
                  color: '#0F172A',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                }}
              >
                Đăng nhập
              </button>
              <button
                onClick={() => onOpenAuthModal('register', 'CUSTOMER')}
                style={{
                  padding: '8px 14px',
                  borderRadius: 8,
                  background: '#00B14F',
                  color: '#FFFFFF',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  boxShadow: '0 2px 8px rgba(0, 177, 79, 0.22)',
                  transition: 'background 0.18s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#009643';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#00B14F';
                }}
              >
                Đăng ký
              </button>
            </div>
          ) : (
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '5px 10px 5px 6px',
                  borderRadius: 8,
                  background: currentTab === 'customer-profile' ? '#F0FDF4' : '#F8FAFC',
                  border: `1px solid ${currentTab === 'customer-profile' ? '#00B14F' : '#E2E8F0'}`,
                  cursor: 'pointer',
                  maxWidth: 190,
                }}
              >
                <img
                  src={
                    currentUser.avatarUrl ||
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
                  }
                  alt={currentUser.fullName}
                  style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
                />
                <span
                  style={{
                    fontSize: '0.83rem',
                    fontWeight: 600,
                    color: '#0F172A',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {currentUser.fullName}
                </span>
                <ChevronDown size={14} color="#64748B" style={{ flexShrink: 0 }} />
              </button>

              {userDropdownOpen && (
                <>
                  <div
                    onClick={() => setUserDropdownOpen(false)}
                    style={{ position: 'fixed', inset: 0, zIndex: 190 }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 8px)',
                      right: 0,
                      width: 240,
                      maxWidth: 'calc(100vw - 28px)',
                      background: '#FFFFFF',
                      borderRadius: 12,
                      boxShadow: '0 16px 36px rgba(15, 23, 42, 0.18)',
                      border: '1px solid #E2E8F0',
                      padding: 6,
                      zIndex: 300,
                      boxSizing: 'border-box',
                    }}
                  >
                    <div style={{ padding: '10px 12px', borderBottom: '1px solid #F1F5F9' }}>
                      <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {currentUser.fullName}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#64748B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {currentUser.email}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onNavigate('customer-profile');
                      }}
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        borderRadius: 6,
                        background: currentTab === 'customer-profile' ? '#F0FDF4' : 'transparent',
                        textAlign: 'left',
                        fontSize: '0.84rem',
                        color: currentTab === 'customer-profile' ? '#00B14F' : '#334155',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        border: 'none',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <UserIcon size={15} /> Quản lý tài khoản
                    </button>

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onNavigate('orders');
                      }}
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        borderRadius: 6,
                        background: currentTab === 'orders' ? '#F0FDF4' : 'transparent',
                        textAlign: 'left',
                        fontSize: '0.84rem',
                        color: currentTab === 'orders' ? '#00B14F' : '#334155',
                        fontWeight: 500,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        border: 'none',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <ClipboardList size={15} /> Đơn hàng của tôi
                    </button>

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        if (onOpenCustomerInvoices) {
                          onOpenCustomerInvoices();
                        } else {
                          onNavigate('customer-profile');
                        }
                      }}
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        borderRadius: 6,
                        background: 'transparent',
                        textAlign: 'left',
                        fontSize: '0.84rem',
                        color: '#334155',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        border: 'none',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <Receipt size={15} color="#00B14F" /> Hóa đơn &amp; Giao dịch
                    </button>

                    {/* Quick Portal Switcher for Multi-Role Accounts */}
                    {currentUser.roles.includes('ADMIN') && (
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onNavigate('admin-overview');
                        }}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: 6,
                          background: '#EEF2FF',
                          textAlign: 'left',
                          fontSize: '0.84rem',
                          color: '#4F46E5',
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          border: '1px solid #C7D2FE',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          marginTop: 4,
                        }}
                      >
                        <ShieldCheck size={15} color="#4F46E5" /> Quản trị Sàn (Admin Console)
                      </button>
                    )}

                    {currentUser.roles.includes('MERCHANT') && (
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onNavigate('merchant-orders');
                        }}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: 6,
                          background: '#FFFBEB',
                          textAlign: 'left',
                          fontSize: '0.84rem',
                          color: '#B45309',
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          border: '1px solid #FDE68A',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          marginTop: 4,
                        }}
                      >
                        <Store size={15} color="#D97706" /> Kênh Nhà Hàng (Seller Center)
                      </button>
                    )}

                    {currentUser.roles.includes('DRIVER') && (
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onNavigate('driver-orders');
                        }}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          borderRadius: 6,
                          background: '#F0FDF4',
                          textAlign: 'left',
                          fontSize: '0.84rem',
                          color: '#047857',
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          border: '1px solid #BBF7D0',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          marginTop: 4,
                        }}
                      >
                        <Bike size={15} color="#00B14F" /> Bảng Tài Xế (Driver Console)
                      </button>
                    )}

                    <div style={{ height: 1, background: '#F1F5F9', margin: '4px 0' }} />

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onLogout();
                      }}
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        borderRadius: 6,
                        background: '#FEF2F2',
                        textAlign: 'left',
                        fontSize: '0.84rem',
                        color: '#DC2626',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        border: 'none',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <LogOut size={15} /> Đăng xuất tài khoản
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Address Picker Modal */}
      {addressModalOpen && (
        <div className="modal-overlay">
          <div className="modal-box" style={{ maxWidth: 460, padding: 24, borderRadius: 16 }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 6, color: '#0F172A' }}>
              Địa chỉ giao hàng
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#64748B', marginBottom: 16 }}>
              Chọn địa chỉ nhận món để hệ thống tính phí vận chuyển và thời gian giao dự kiến
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
              {(currentUser?.savedAddresses && currentUser.savedAddresses.length > 0
                ? currentUser.savedAddresses.map((a) => `${a.label}: ${a.fullAddress}`)
                : [
                    '123 Nguyễn Huệ, P. Bến Nghé, Quận 1, TP. HCM',
                    '45 Lê Duẩn, P. Bến Nghé, Quận 1, TP. HCM',
                    'Tòa nhà Landmark 81, Vinhomes Central Park, Bình Thạnh',
                    '15 Mai Chí Thọ, P. An Phú, TP. Thủ Đức',
                  ]
              ).map((addr, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setDeliveryAddress(addr);
                    setAddressModalOpen(false);
                  }}
                  style={{
                    padding: '11px 14px',
                    borderRadius: 8,
                    border: `1px solid ${deliveryAddress === addr ? '#00B14F' : '#E2E8F0'}`,
                    background: deliveryAddress === addr ? '#F0FDF4' : '#FFFFFF',
                    cursor: 'pointer',
                    fontSize: '0.84rem',
                    fontWeight: deliveryAddress === addr ? 700 : 500,
                    color: deliveryAddress === addr ? '#00B14F' : '#334155',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <MapPin size={15} style={{ flexShrink: 0 }} />
                  <span>{addr}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              {currentUser && (
                <button
                  onClick={() => {
                    setAddressModalOpen(false);
                    onNavigate('customer-profile');
                  }}
                  className="btn btn-primary"
                  style={{ flex: 1, padding: '10px', borderRadius: 8 }}
                >
                  Quản lý sổ địa chỉ
                </button>
              )}
              <button
                onClick={() => setAddressModalOpen(false)}
                className="btn btn-secondary"
                style={{ flex: 1, padding: '10px', borderRadius: 8 }}
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
