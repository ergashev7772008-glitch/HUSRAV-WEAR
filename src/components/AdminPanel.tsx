import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Check,
  CheckCheck,
  Edit3,
  Lock,
  LogOut,
  Package,
  Percent,
  Phone,
  Plus,
  Settings,
  ShoppingBag,
  Tag,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { formatPrice } from '../data/catalog';
import {
  OrderRecord,
  OrderStatus,
  Product,
  ProductCategory,
  ProductColor,
  SiteSettings,
} from '../types/store';

interface AdminPanelProps {
  onExitAdmin: () => void;
}

type AdminTab = 'orders' | 'products' | 'settings';

const STUDIO_GALLERY_IMAGES = [
  { label: 'Kardigan (Qora)', url: '/assets/products/cardigan_black.jpg' },
  { label: 'Kardigan (Kulrang)', url: '/assets/products/cardigan_grey.jpg' },
  { label: 'Baza Futbolka', url: '/assets/products/basic_tee.jpg' },
  { label: 'Finka Polo (Qora)', url: '/assets/products/polo_finka.jpg' },
  { label: 'Klassik Shim (Qora)', url: '/assets/products/classic_trousers.jpg' },
  { label: 'Xudi (Qora lookbook)', url: '/assets/aistudio/IMAGE_2026-12-07_19_35_51_30b7649b.jpg' },
  { label: 'Moviy Keng Jinsi', url: '/assets/aistudio/IMAGE_2026-12-07_19_35_56_53740ab5.jpg' },
  { label: 'Ko‘ylak: Qizil Katak (Oq fon)', url: '/src/assets/images/shirt_red_check_white_1796653966760.jpg' },
  { label: 'Ko‘ylak: Ko‘k Chiziq (Oq fon)', url: '/src/assets/images/shirt_blue_stripe_white_1796653967242.jpg' },
  { label: 'Ko‘ylak: Kulrang Chiziq (Oq fon)', url: '/src/assets/images/shirt_grey_stripe_white_1796653968513.jpg' },
  { label: 'Qishki Zip-Xudi (Oq fon)', url: '/src/assets/images/winter_zip_hoodie_white_1796653462389.jpg' },
  { label: 'Qishki Flisli Shim (Oq fon)', url: '/src/assets/images/winter_fleece_pants_white_1796653463066.jpg' },
  { label: 'Olimpiyka (Look 1)', url: '/assets/hero/look_1.jpg' },
  { label: 'Bordo Dvoyka (Look 2)', url: '/assets/hero/look_2.jpg' },
  { label: 'Kulrang Jogger (Look 3)', url: '/assets/hero/look_3.jpg' },
  { label: 'Qora Zip-Xudi (Look 4)', url: '/assets/hero/look_4.jpg' },
  { label: 'Kulrang Xudi (Look 5)', url: '/assets/hero/look_5.jpg' },
  { label: 'Qora Xudi (Look 6)', url: '/assets/hero/look_6.jpg' },
];

const STATUS_LABELS: Record<OrderStatus, { label: string; cls: string }> = {
  new: { label: 'Yangi', cls: 'bg-[#FEF2F2] text-[#B82925] border-[#F6C8C7]' },
  confirmed: { label: 'Tasdiqlangan', cls: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]' },
  delivering: { label: 'Kuryerda', cls: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]' },
  completed: { label: 'Yetkazildi', cls: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]' },
  cancelled: { label: 'Bekor qilindi', cls: 'bg-[#F3F4F6] text-[#4B5563] border-[#D1D5DB]' },
};

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

function playNotificationChime(): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(660, now);
    osc1.frequency.setValueAtTime(880, now + 0.12);
    gain1.gain.setValueAtTime(0.08, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.36);
  } catch {
    // Ignore audio context block before user gesture
  }
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onExitAdmin }) => {
  const [authStatus, setAuthStatus] = useState<'loading' | 'setup' | 'login' | 'authenticated'>('loading');
  const [token, setToken] = useState<string>('');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('orders');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [settingsDraft, setSettingsDraft] = useState<SiteSettings | null>(null);

  const [sseConnected, setSseConnected] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  const [liveToast, setLiveToast] = useState<OrderRecord | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<OrderStatus | 'all'>('all');

  // Bulk discount state
  const [bulkCategory, setBulkCategory] = useState<ProductCategory>('all');
  const [bulkPercent, setBulkPercent] = useState<number>(15);
  const [bulkBusy, setBulkBusy] = useState(false);

  // Add / Edit Product Modal State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [prodSku, setProdSku] = useState('');
  const [prodNameUz, setProdNameUz] = useState('');
  const [prodNameRu, setProdNameRu] = useState('');
  const [prodCategory, setProdCategory] = useState<Exclude<ProductCategory, 'all'>>('casual');
  const [prodPrice, setProdPrice] = useState('650000');
  const [prodOldPrice, setProdOldPrice] = useState('');
  const [prodSizes, setProdSizes] = useState<string[]>(['S', 'M', 'L', 'XL']);
  const [prodImage, setProdImage] = useState('/assets/hero/look_1.jpg');
  const [prodColors, setProdColors] = useState<ProductColor[]>([
    { id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#18181A' },
  ]);
  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#4B5338');
  const [prodDescUz, setProdDescUz] = useState('');
  const [prodCompUz, setProdCompUz] = useState('85% Paxta, 15% Poliester');
  const [prodIsNew, setProdIsNew] = useState(true);
  const [prodInStock, setProdInStock] = useState(true);
  const [uploadBusy, setUploadBusy] = useState(false);
  const [saveBusy, setSaveBusy] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [confirmNewAdminPassword, setConfirmNewAdminPassword] = useState('');
  const [passwordChangeBusy, setPasswordChangeBusy] = useState(false);

  const showFlash = useCallback((msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? '' : prev));
    }, 3000);
  }, []);

  // Check Auth Configuration on Mount
  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth/status')
      .then((res) => res.json())
      .then((data: { configured?: boolean }) => {
        if (!active) return;
        setAuthStatus(data.configured ? 'login' : 'setup');
      })
      .catch(() => {
        if (active) setAuthStatus('login');
      });
    return () => {
      active = false;
    };
  }, []);

  const authHeaders = useCallback(
    () => ({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  // Fetch Initial Dashboard Data once authenticated
  const loadDashboard = useCallback(
    async (bearer: string) => {
      const res = await fetch('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${bearer}` },
      });
      if (res.status === 401) {
        setToken('');
        setAuthStatus('login');
        return;
      }
      if (!res.ok) return;
      const data = (await res.json()) as {
        products: Product[];
        orders: OrderRecord[];
        settings: SiteSettings;
      };
      setProducts(data.products);
      setOrders(data.orders);
      setSettings(data.settings);
      setSettingsDraft(data.settings);
    },
    []
  );

  useEffect(() => {
    if (authStatus !== 'authenticated' || !token) return;
    loadDashboard(token);

    const es = new EventSource(`/api/admin/stream?token=${encodeURIComponent(token)}`);
    es.addEventListener('connected', () => setSseConnected(true));
    es.addEventListener('order:created', (e) => {
      try {
        const parsed = JSON.parse((e as MessageEvent).data) as { order: OrderRecord };
        setOrders((prev) => {
          if (prev.some((o) => o.id === parsed.order.id)) return prev;
          return [parsed.order, ...prev];
        });
        setLiveToast(parsed.order);
        if (soundEnabledRef.current) {
          playNotificationChime();
        }
      } catch {
        // Ignore malformed SSE payload
      }
    });
    es.addEventListener('order:updated', (e) => {
      try {
        const parsed = JSON.parse((e as MessageEvent).data) as { order: OrderRecord };
        setOrders((prev) => prev.map((o) => (o.id === parsed.order.id ? parsed.order : o)));
      } catch {
        // Ignore malformed SSE payload
      }
    });
    es.addEventListener('store:updated', (e) => {
      try {
        const parsed = JSON.parse((e as MessageEvent).data) as {
          products: Product[];
          settings: SiteSettings;
        };
        setProducts(parsed.products);
        setSettings(parsed.settings);
      } catch {
        // Ignore malformed SSE payload
      }
    });
    es.onerror = () => {
      setSseConnected(false);
    };

    return () => {
      es.close();
      setSseConnected(false);
    };
  }, [authStatus, token, loadDashboard]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (authStatus === 'setup') {
      if (passwordInput.trim().length < 6) {
        setAuthError('Parol kamida 6 ta belgidan iborat bo‘lishi kerak.');
        return;
      }
      if (passwordInput !== confirmPasswordInput) {
        setAuthError('Parollar bir-biriga mos kelmadi.');
        return;
      }
    }

    setAuthBusy(true);
    try {
      const endpoint = authStatus === 'setup' ? '/api/admin/setup' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Kirishda xatolik yuz berdi.');
        return;
      }
      setToken(data.token);
      setPasswordInput('');
      setConfirmPasswordInput('');
      setAuthStatus('authenticated');
    } catch {
      setAuthError('Server bilan aloqa o‘rnatilmadi.');
    } finally {
      setAuthBusy(false);
    }
  };

  const unreadOrdersCount = useMemo(
    () => orders.filter((o) => !o.isRead).length,
    [orders]
  );

  const totalRevenue = useMemo(
    () =>
      orders
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => sum + o.total, 0),
    [orders]
  );

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'all') return orders;
    return orders.filter((o) => o.status === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  const handleOrderStatusChange = async (orderId: string, nextStatus: OrderStatus) => {
    const res = await fetch(`/api/admin/orders/${encodeURIComponent(orderId)}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ status: nextStatus, isRead: true }),
    });
    if (res.ok) {
      const data = (await res.json()) as { order: OrderRecord };
      setOrders((prev) => prev.map((o) => (o.id === orderId ? data.order : o)));
      showFlash('Buyurtma holati yangilandi');
    }
  };

  const handleMarkAllRead = async () => {
    const res = await fetch('/api/admin/orders/mark-all-read', {
      method: 'POST',
      headers: authHeaders(),
    });
    if (res.ok) {
      const data = (await res.json()) as { orders: OrderRecord[] };
      setOrders(data.orders);
      setLiveToast(null);
      showFlash('Barcha bildirishnomalar o‘qildi');
    }
  };

  const openAddProductModal = () => {
    setEditingProductId(null);
    setProdSku(`HW-${Math.floor(1000 + Math.random() * 8999)}`);
    setProdNameUz('');
    setProdNameRu('');
    setProdCategory('casual');
    setProdPrice('650000');
    setProdOldPrice('');
    setProdSizes(['S', 'M', 'L', 'XL']);
    setProdImage('/assets/hero/look_1.jpg');
    setProdColors([{ id: 'black', nameUz: 'Qora', nameRu: 'Чёрный', hex: '#18181A' }]);
    setProdDescUz('');
    setProdCompUz('85% Paxta, 15% Poliester');
    setProdIsNew(true);
    setProdInStock(true);
    setIsProductModalOpen(true);
  };

  const openEditProductModal = (prod: Product) => {
    setEditingProductId(prod.id);
    setProdSku(prod.sku);
    setProdNameUz(prod.nameUz);
    setProdNameRu(prod.nameRu);
    setProdCategory(prod.category);
    setProdPrice(String(prod.price));
    setProdOldPrice(prod.oldPrice ? String(prod.oldPrice) : '');
    setProdSizes(prod.sizes);
    setProdImage(prod.image || '/assets/hero/look_1.jpg');
    setProdColors(prod.colors);
    setProdDescUz(prod.descriptionUz);
    setProdCompUz(prod.compositionUz);
    setProdIsNew(Boolean(prod.isNew));
    setProdInStock(Boolean(prod.inStock));
    setIsProductModalOpen(true);
  };

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadBusy(true);
    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Read error'));
        reader.readAsDataURL(file);
      });
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ dataBase64: base64 }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (res.ok && data.url) {
        setProdImage(data.url);
        showFlash('Rasm yuklandi');
      } else {
        showFlash(data.error || 'Rasm yuklashda xatolik');
      }
    } finally {
      setUploadBusy(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.round(Number(prodPrice) || 0);
    const numericOld = prodOldPrice.trim() ? Math.round(Number(prodOldPrice)) : undefined;
    if (!prodNameUz.trim() || numericPrice <= 0) return;

    setSaveBusy(true);
    try {
      const payload = {
        sku: prodSku.trim(),
        nameUz: prodNameUz.trim(),
        nameRu: prodNameRu.trim() || prodNameUz.trim(),
        category: prodCategory,
        price: numericPrice,
        oldPrice: numericOld && numericOld > numericPrice ? numericOld : undefined,
        removeDiscount: !numericOld || numericOld <= numericPrice,
        sizes: prodSizes,
        colors: prodColors,
        image: prodImage,
        descriptionUz: prodDescUz.trim(),
        compositionUz: prodCompUz.trim(),
        isNew: prodIsNew,
        inStock: prodInStock,
      };

      const url = editingProductId
        ? `/api/admin/products/${encodeURIComponent(editingProductId)}`
        : '/api/admin/products';
      const method = editingProductId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: authHeaders(),
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setIsProductModalOpen(false);
        await loadDashboard(token);
        showFlash(editingProductId ? 'Mahsulot yangilandi' : 'Yangi mahsulot qo‘shildi');
      }
    } finally {
      setSaveBusy(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const res = await fetch(`/api/admin/products/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      setDeleteConfirmId(null);
      showFlash('Mahsulot o‘chirildi');
    }
  };

  const handleToggleStock = async (prod: Product) => {
    const res = await fetch(`/api/admin/products/${encodeURIComponent(prod.id)}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ inStock: !prod.inStock }),
    });
    if (res.ok) {
      const data = (await res.json()) as { product: Product };
      setProducts((prev) => prev.map((p) => (p.id === prod.id ? data.product : p)));
    }
  };

  const handleQuickProductDiscount = async (prod: Product, percent: number) => {
    let body: Record<string, unknown>;
    if (percent === 0) {
      body = { removeDiscount: true };
    } else {
      const base = prod.oldPrice && prod.oldPrice > prod.price ? prod.oldPrice : prod.price;
      const nextPrice = Math.max(10000, Math.round((base * (100 - percent)) / 100 / 1000) * 1000);
      body = { price: nextPrice, oldPrice: base };
    }

    const res = await fetch(`/api/admin/products/${encodeURIComponent(prod.id)}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify(body),
    });
    if (res.ok) {
      const data = (await res.json()) as { product: Product };
      setProducts((prev) => prev.map((p) => (p.id === prod.id ? data.product : p)));
      showFlash(percent === 0 ? 'Skidka olib tashlandi' : `-${percent}% skidka qo‘llandi`);
    }
  };

  const handleBulkDiscount = async (percentOverride?: number) => {
    const pct = percentOverride !== undefined ? percentOverride : bulkPercent;
    setBulkBusy(true);
    try {
      const res = await fetch('/api/admin/products/bulk-discount', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ category: bulkCategory, discountPercent: pct }),
      });
      if (res.ok) {
        const data = (await res.json()) as { products: Product[] };
        setProducts(data.products);
        showFlash(pct === 0 ? 'Barcha skidkalar bekor qilindi' : `-${pct}% ommaviy skidka qo‘llandi`);
      }
    } finally {
      setBulkBusy(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settingsDraft) return;
    setSaveBusy(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: authHeaders(),
        body: JSON.stringify(settingsDraft),
      });
      if (res.ok) {
        const data = (await res.json()) as { settings: SiteSettings };
        setSettings(data.settings);
        setSettingsDraft(data.settings);
        showFlash('Sayt sozlamalari saqlandi va jonli yangilandi');
      }
    } finally {
      setSaveBusy(false);
    }
  };

  // Auth Gate UI
  if (authStatus !== 'authenticated') {
    return (
      <div className="min-h-screen bg-[#F5F5F3] text-[#111111] flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-white border border-[#E2DFD7] rounded-lg p-7 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display text-xl font-bold tracking-tight">HUSRAV WEAR</p>
              <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#666664]">
                BE CONFIDENT · ADMIN
              </p>
            </div>
            <div className="w-10 h-10 rounded-md bg-[#111111] text-white flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
          </div>

          {authStatus === 'loading' ? (
            <p className="mt-8 text-sm text-[#666664]">Tekshirilmoqda...</p>
          ) : (
            <form onSubmit={handleAuthSubmit} className="mt-7 space-y-4">
              <div>
                <h1 className="font-display text-lg font-semibold text-[#111111]">
                  {authStatus === 'setup'
                    ? 'Admin parolini o‘rnating'
                    : 'Admin panelga kirish'}
                </h1>
                <p className="mt-1 text-xs text-[#666664] leading-relaxed">
                  {authStatus === 'setup'
                    ? 'Saytni boshqarish, buyurtmalarni qabul qilish va mahsulotlarni tahrirlash uchun xavfsiz parol yarating.'
                    : 'Boshqaruv paneliga kirish uchun admin parolini kiriting.'}
                </p>
              </div>

              {authError && (
                <div className="p-3 text-xs font-medium text-[#B82925] bg-[#FDF2F2] border border-[#F5C6C5] rounded-md">
                  {authError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  Parol
                </label>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Kamida 6 ta belgi"
                  className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-[#D9D7D0] rounded-md focus:outline-none focus:bg-white focus:border-[#111111]"
                />
              </div>

              {authStatus === 'setup' && (
                <div>
                  <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                    Parolni tasdiqlang
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPasswordInput}
                    onChange={(e) => setConfirmPasswordInput(e.target.value)}
                    placeholder="Parolni qayta kiriting"
                    className="w-full h-11 px-3.5 text-sm bg-[#FAFAFA] border border-[#D9D7D0] rounded-md focus:outline-none focus:bg-white focus:border-[#111111]"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authBusy}
                className="ts-btn w-full h-11 text-sm font-semibold text-white bg-[#111111] rounded-md hover:bg-[#2A2A28] disabled:opacity-60 cursor-pointer"
              >
                {authBusy
                  ? 'Yuklanmoqda...'
                  : authStatus === 'setup'
                    ? 'Saqlash va kirish'
                    : 'Kirish'}
              </button>
            </form>
          )}

          <div className="mt-6 pt-5 border-t border-[#EFECE6]">
            <button
              type="button"
              onClick={onExitAdmin}
              className="ts-link inline-flex items-center gap-1.5 text-xs font-medium text-[#4A4843] hover:text-[#111111] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Asosiy do‘kon saytiga qaytish</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F3] text-[#111111] flex flex-col">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-40 bg-[#141413] text-white border-b border-[#2A2927]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div>
              <span className="font-display text-lg font-bold tracking-tight">HUSRAV WEAR</span>
              <span className="ml-2 px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase bg-white/10 text-white rounded-sm">
                Admin Panel
              </span>
            </div>
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium ${
                sseConnected ? 'text-[#6EE7B7]' : 'text-[#FCD34D]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  sseConnected ? 'bg-[#10B981]' : 'bg-[#F59E0B]'
                }`}
              />
              <span>{sseConnected ? 'Sayt bilan jonli bog‘liq' : 'Ulanmoqda...'}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              title={soundEnabled ? 'Ovozli bildirishnoma yoniq' : 'Ovoz o‘chirilgan'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-white/10 hover:bg-white/15 cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-white/60" />}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className="relative inline-flex items-center gap-1.5 px-3 h-10 text-xs font-semibold rounded-md bg-white/10 hover:bg-white/15 cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">Bildirishnomalar</span>
              {unreadOrdersCount > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] font-bold bg-[#B82925] text-white rounded-full tabular-nums">
                  {unreadOrdersCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 px-3.5 h-10 text-xs font-semibold bg-white text-[#111111] rounded-md hover:bg-[#E5E5E3] cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Saytni ko‘rish</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setToken('');
                setAuthStatus('login');
              }}
              aria-label="Chiqish"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/20 hover:bg-white/10 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Live Incoming Order Toast Notification */}
      {liveToast && (
        <div className="fixed top-20 right-4 z-50 w-full max-w-sm bg-[#141413] text-white border border-[#2E6F40] rounded-lg p-4 shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#2E6F40] text-white flex items-center justify-center shrink-0">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#6EE7B7]">
                  Yangi buyurtma keldi! #{liveToast.orderNumber}
                </p>
                <p className="mt-0.5 text-sm font-semibold">{liveToast.customerName}</p>
                <p className="text-xs text-[#D8D5CD] tabular-nums">
                  {liveToast.phone} · {formatPrice(liveToast.total, "so'm")}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLiveToast(null)}
              className="p-1 text-white/70 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Status Flash */}
      {statusMessage && (
        <div className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#111111] text-white rounded-md shadow-lg">
          <Check className="w-4 h-4 text-[#6EE7B7]" />
          <span>{statusMessage}</span>
        </div>
      )}

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
        {/* Top Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#E5E5E3] rounded-lg p-5">
            <p className="text-xs font-medium text-[#666664]">Yangi bildirishnomalar</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-[#B82925] tabular-nums">
              {unreadOrdersCount}
            </p>
          </div>
          <div className="bg-white border border-[#E5E5E3] rounded-lg p-5">
            <p className="text-xs font-medium text-[#666664]">Jami buyurtmalar</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-[#111111] tabular-nums">
              {orders.length}
            </p>
          </div>
          <div className="bg-white border border-[#E5E5E3] rounded-lg p-5">
            <p className="text-xs font-medium text-[#666664]">Umumiy tushum</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-[#111111] tabular-nums">
              {formatPrice(totalRevenue, "so'm")}
            </p>
          </div>
          <div className="bg-white border border-[#E5E5E3] rounded-lg p-5">
            <p className="text-xs font-medium text-[#666664]">Katalogdagi mahsulotlar</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-[#111111] tabular-nums">
              {products.length}
            </p>
          </div>
        </div>

        {/* Workspace Tab Switcher */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#E2DFD7] pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
              activeTab === 'orders'
                ? 'bg-[#111111] text-white'
                : 'bg-white text-[#4A4843] border border-[#E2DFD7] hover:text-[#111111]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Buyurtmalar va Bildirishnomalar</span>
            {unreadOrdersCount > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] font-bold bg-[#B82925] text-white rounded-full tabular-nums">
                {unreadOrdersCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
              activeTab === 'products'
                ? 'bg-[#111111] text-white'
                : 'bg-white text-[#4A4843] border border-[#E2DFD7] hover:text-[#111111]'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Mahsulotlar va Skidka</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
              activeTab === 'settings'
                ? 'bg-[#111111] text-white'
                : 'bg-white text-[#4A4843] border border-[#E2DFD7] hover:text-[#111111]'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Sayt Boshqaruvi</span>
          </button>
        </div>

        {/* TAB 1: ORDERS & NOTIFICATIONS */}
        {activeTab === 'orders' && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {(['all', 'new', 'confirmed', 'delivering', 'completed', 'cancelled'] as const).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setOrderStatusFilter(st)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer ${
                        orderStatusFilter === st
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-[#4A4843] border-[#E2DFD7] hover:border-[#111111]'
                      }`}
                    >
                      {st === 'all' ? 'Barchasi' : STATUS_LABELS[st].label}
                    </button>
                  )
                )}
              </div>

              {unreadOrdersCount > 0 && (
                <button
                  type="button"
                  onClick={handleMarkAllRead}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#111111] bg-white border border-[#D4D4D0] rounded-md hover:border-[#111111] cursor-pointer"
                >
                  <CheckCheck className="w-4 h-4" />
                  <span>Barchasini o‘qilgan deb belgilash</span>
                </button>
              )}
            </div>

            {filteredOrders.length === 0 ? (
              <div className="bg-white border border-[#E5E5E3] rounded-lg p-12 text-center">
                <Bell className="w-8 h-8 mx-auto text-[#8A8780]" />
                <h2 className="mt-3 font-display text-lg font-semibold text-[#111111]">
                  Hozircha buyurtmalar yo‘q
                </h2>
                <p className="mt-1 text-xs text-[#666664] max-w-[44ch] mx-auto">
                  Mijoz asosiy saytda xaridni rasmiylashtirgan zahoti shu yerda jonli bildirishnoma paydo bo‘ladi.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map((order) => {
                  const statusMeta = STATUS_LABELS[order.status];
                  return (
                    <div
                      key={order.id}
                      className={`bg-white rounded-lg p-5 sm:p-6 border ${
                        !order.isRead
                          ? 'border-[#B82925] ring-1 ring-[#B82925]/20'
                          : 'border-[#E5E5E3]'
                      }`}
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#F0EDE6]">
                        <div className="flex flex-wrap items-center gap-3">
                          {!order.isRead && (
                            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#B82925] text-white rounded-sm">
                              Yangi xabar
                            </span>
                          )}
                          <span className="font-display text-base font-bold tabular-nums">
                            #{order.orderNumber}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 text-xs font-semibold border rounded-sm ${statusMeta.cls}`}
                          >
                            {statusMeta.label}
                          </span>
                          <span className="text-xs text-[#666664] tabular-nums">
                            {new Date(order.createdAt).toLocaleString('uz-UZ')}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <select
                            aria-label="Buyurtma holati"
                            value={order.status}
                            onChange={(e) =>
                              handleOrderStatusChange(order.id, e.target.value as OrderStatus)
                            }
                            className="h-9 px-3 text-xs font-semibold bg-[#FAFAFA] border border-[#D4D4D0] rounded-md cursor-pointer focus:outline-none focus:border-[#111111]"
                          >
                            <option value="new">Yangi</option>
                            <option value="confirmed">Tasdiqlangan</option>
                            <option value="delivering">Kuryerda</option>
                            <option value="completed">Yetkazildi</option>
                            <option value="cancelled">Bekor qilindi</option>
                          </select>
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6">
                        <div className="lg:col-span-5 space-y-2 text-xs">
                          <p className="text-sm font-semibold text-[#111111]">
                            {order.customerName}
                          </p>
                          <p>
                            <a
                              href={`tel:${order.phone.replace(/\s+/g, '')}`}
                              className="inline-flex items-center gap-1.5 font-semibold text-[#111111] hover:underline tabular-nums"
                            >
                              <Phone className="w-3.5 h-3.5" />
                              {order.phone}
                            </a>
                          </p>
                          <p className="text-[#4A4843]">
                            {order.city}, {order.address}
                          </p>
                          <p className="text-[#666664]">
                            To‘lov: <strong className="text-[#111111] uppercase">{order.paymentMethod}</strong> · Primerka:{' '}
                            <strong className="text-[#111111]">
                              {order.withFitting ? 'Ha (bepul)' : 'Yo‘q'}
                            </strong>
                          </p>
                        </div>

                        <div className="lg:col-span-7 space-y-2">
                          {order.items.map((item, idx) => (
                            <div
                              key={`${order.id}-${idx}`}
                              className="flex items-center justify-between gap-3 p-2.5 bg-[#FAFAFA] border border-[#EFECE6] rounded-md text-xs"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                {item.image && (
                                  <img
                                    src={item.image}
                                    alt={item.nameUz}
                                    className="w-10 h-10 object-contain bg-white rounded-sm border border-[#E5E5E3] shrink-0"
                                  />
                                )}
                                <div className="min-w-0">
                                  <p className="font-semibold text-[#111111] truncate">
                                    {item.nameUz}
                                  </p>
                                  <p className="text-[#666664]">
                                    {item.sku} · {item.colorNameUz} · {item.size} × {item.quantity}
                                  </p>
                                </div>
                              </div>
                              <span className="font-semibold tabular-nums shrink-0">
                                {formatPrice(item.unitPrice * item.quantity, "so'm")}
                              </span>
                            </div>
                          ))}

                          <div className="pt-2 flex items-center justify-between text-sm font-bold text-[#111111]">
                            <span>Jami to‘lov ({order.itemsCount} ta):</span>
                            <span className="tabular-nums">{formatPrice(order.total, "so'm")}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: PRODUCTS & DISCOUNTS */}
        {activeTab === 'products' && (
          <section className="space-y-6">
            {/* Bulk Discount & Add Product Header */}
            <div className="bg-white border border-[#E5E5E3] rounded-lg p-5 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B82925]">
                  <Percent className="w-4 h-4" />
                  <span>Ommaviy Skidka Boshqaruvi</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    aria-label="Skidka kategoriyasi"
                    value={bulkCategory}
                    onChange={(e) => setBulkCategory(e.target.value as ProductCategory)}
                    className="h-10 px-3 text-xs font-medium bg-[#FAFAFA] border border-[#D4D4D0] rounded-md"
                  >
                    <option value="all">Barcha mahsulotlar</option>
                    <option value="outerwear">Ustki kiyim</option>
                    <option value="denim">Jinsi va shimlar</option>
                    <option value="casual">Xudi va dvoyka</option>
                  </select>

                  <div className="inline-flex items-center border border-[#D4D4D0] rounded-md overflow-hidden">
                    <input
                      type="number"
                      min={1}
                      max={80}
                      value={bulkPercent}
                      onChange={(e) => setBulkPercent(Number(e.target.value))}
                      aria-label="Chegirma foizi"
                      className="w-16 h-10 px-2.5 text-xs font-semibold text-center tabular-nums focus:outline-none"
                    />
                    <span className="px-2.5 h-10 flex items-center bg-[#F4F4F2] text-xs font-semibold text-[#666664]">
                      %
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={bulkBusy}
                    onClick={() => handleBulkDiscount()}
                    className="ts-btn h-10 px-4 text-xs font-semibold text-white bg-[#B82925] rounded-md hover:bg-[#9D211E] cursor-pointer"
                  >
                    Skidka qo‘llash
                  </button>

                  <button
                    type="button"
                    disabled={bulkBusy}
                    onClick={() => handleBulkDiscount(0)}
                    className="h-10 px-3.5 text-xs font-medium text-[#111111] bg-[#FAFAFA] border border-[#D4D4D0] rounded-md hover:border-[#111111] cursor-pointer"
                  >
                    Skidkalarni tozalash
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={openAddProductModal}
                className="ts-btn inline-flex items-center justify-center gap-2 h-11 px-5 text-xs font-semibold text-white bg-[#111111] rounded-md hover:bg-[#2A2A28] cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Yangi mahsulot qo‘shish</span>
              </button>
            </div>

            {/* Product Management Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {products.map((prod) => {
                const discountPct = prod.oldPrice
                  ? Math.round(((prod.oldPrice - prod.price) / prod.oldPrice) * 100)
                  : 0;
                return (
                  <div
                    key={prod.id}
                    className="bg-white border border-[#E5E5E3] rounded-lg p-4 sm:p-5 flex gap-4"
                  >
                    <div className="w-24 h-28 bg-[#F4F4F2] rounded-md overflow-hidden shrink-0 border border-[#EFECE6]">
                      {prod.image && (
                        <img
                          src={prod.image}
                          alt={prod.nameUz}
                          className="w-full h-full object-contain"
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[11px] font-semibold text-[#666664] tabular-nums">
                              {prod.sku} · {prod.category.toUpperCase()}
                            </p>
                            <h3 className="text-sm font-semibold text-[#111111] truncate">
                              {prod.nameUz}
                            </h3>
                          </div>
                          {discountPct > 0 && (
                            <span className="px-2 py-0.5 text-[11px] font-bold bg-[#FEF2F2] text-[#B82925] rounded-sm tabular-nums shrink-0">
                              -{discountPct}%
                            </span>
                          )}
                        </div>

                        <div className="mt-1.5 flex items-baseline gap-2">
                          <span className="text-sm font-bold text-[#111111] tabular-nums">
                            {formatPrice(prod.price, "so'm")}
                          </span>
                          {prod.oldPrice && (
                            <span className="text-xs text-[#8A8780] line-through tabular-nums">
                              {formatPrice(prod.oldPrice, "so'm")}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-[#F0EDE6] flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleToggleStock(prod)}
                            className={`px-2 py-1 text-[11px] font-semibold rounded-sm border cursor-pointer ${
                              prod.inStock
                                ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]'
                                : 'bg-[#F3F4F6] text-[#6B7280] border-[#D1D5DB]'
                            }`}
                          >
                            {prod.inStock ? 'Mavjud' : 'Tugagan'}
                          </button>

                          {[10, 20, 30].map((pct) => (
                            <button
                              key={pct}
                              type="button"
                              onClick={() => handleQuickProductDiscount(prod, pct)}
                              className="px-2 py-1 text-[11px] font-semibold text-[#B82925] bg-[#FEF2F2] hover:bg-[#FEE2E2] rounded-sm cursor-pointer tabular-nums"
                            >
                              -{pct}%
                            </button>
                          ))}
                          {discountPct > 0 && (
                            <button
                              type="button"
                              onClick={() => handleQuickProductDiscount(prod, 0)}
                              className="px-2 py-1 text-[11px] font-medium text-[#4A4843] bg-[#F4F4F2] hover:bg-[#E5E5E3] rounded-sm cursor-pointer"
                            >
                              Skidkani olish
                            </button>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditProductModal(prod)}
                            aria-label="Tahrirlash"
                            className="p-2 text-[#111111] bg-[#F4F4F2] hover:bg-[#E5E5E3] rounded-md cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          {deleteConfirmId === prod.id ? (
                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(prod.id)}
                              className="px-2.5 py-1.5 text-[11px] font-bold text-white bg-[#B82925] rounded-md cursor-pointer"
                            >
                              Tasdiqlash
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(prod.id)}
                              aria-label="O'chirish"
                              className="p-2 text-[#B82925] bg-[#FEF2F2] hover:bg-[#FEE2E2] rounded-md cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 3: SITE SETTINGS */}
        {activeTab === 'settings' && settingsDraft && (
          <>
          <form
            onSubmit={handleSaveSettings}
            className="bg-white border border-[#E5E5E3] rounded-lg p-6 sm:p-8 space-y-6"
          >
            <div>
              <h2 className="font-display text-lg font-semibold text-[#111111]">
                Asosiy sayt matnlari va aloqa sozlamalari
              </h2>
              <p className="mt-1 text-xs text-[#666664]">
                Bu yerda o‘zgartirilgan ma’lumotlar asosiy do‘kon saytida darhol aks etadi.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  Brend nomi
                </label>
                <input
                  type="text"
                  value={settingsDraft.brandTitle}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, brandTitle: e.target.value })
                  }
                  className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  Brend shiori
                </label>
                <input
                  type="text"
                  value={settingsDraft.brandSlogan}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, brandSlogan: e.target.value })
                  }
                  className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  Tepa e’lon lentasi (O‘zbekcha, bo‘sh qolsa yashiriladi)
                </label>
                <input
                  type="text"
                  value={settingsDraft.announcementUz}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, announcementUz: e.target.value })
                  }
                  placeholder="Masalan: Yangi kolleksiyaga -20% chegirma!"
                  className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  Tepa e’lon lentasi (Ruscha)
                </label>
                <input
                  type="text"
                  value={settingsDraft.announcementRu}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, announcementRu: e.target.value })
                  }
                  placeholder="Например: Скидки до -20% на новую коллекцию!"
                  className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  Aloqa telefoni
                </label>
                <input
                  type="text"
                  value={settingsDraft.phoneDisplay}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, phoneDisplay: e.target.value })
                  }
                  className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  Ish vaqti
                </label>
                <input
                  type="text"
                  value={settingsDraft.storeHours}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, storeHours: e.target.value })
                  }
                  className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  Google Maps lokatsiya havolasi
                </label>
                <input
                  type="url"
                  value={settingsDraft.mapUrl}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, mapUrl: e.target.value })
                  }
                  className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  Instagram handle
                </label>
                <input
                  type="text"
                  value={settingsDraft.instagramHandle}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, instagramHandle: e.target.value })
                  }
                  className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  Bepul yetkazish chegarasi (so‘m)
                </label>
                <input
                  type="number"
                  min={0}
                  step={10000}
                  value={settingsDraft.freeDeliveryThreshold}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      freeDeliveryThreshold: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  Standart yetkazish narxi (so‘m)
                </label>
                <input
                  type="number"
                  min={0}
                  step={5000}
                  value={settingsDraft.standardDeliveryFee}
                  onChange={(e) =>
                    setSettingsDraft({
                      ...settingsDraft,
                      standardDeliveryFee: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  Kirish qismi tavsifi (O‘zbekcha)
                </label>
                <textarea
                  rows={3}
                  value={settingsDraft.heroSubtitleUz}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, heroSubtitleUz: e.target.value })
                  }
                  className="w-full p-3 text-sm border border-[#D4D4D0] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  Kirish qismi tavsifi (Ruscha)
                </label>
                <textarea
                  rows={3}
                  value={settingsDraft.heroSubtitleRu}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, heroSubtitleRu: e.target.value })
                  }
                  className="w-full p-3 text-sm border border-[#D4D4D0] rounded-md"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#F0EDE6] flex justify-end">
              <button
                type="submit"
                disabled={saveBusy}
                className="ts-btn h-11 px-6 text-sm font-semibold text-white bg-[#111111] rounded-md hover:bg-[#2A2A28] cursor-pointer"
              >
                {saveBusy ? 'Saqlanmoqda...' : 'O‘zgarishlarni saytga qo‘llash'}
              </button>
            </div>
          </form>

          <div className="mt-6 bg-white border border-[#E2DFD7] rounded-lg p-6">
            <h2 className="font-display text-lg font-semibold text-[#111111]">
              Admin panel parolini yangilash
            </h2>
            <p className="mt-1 text-xs text-[#65635E]">
              Saytni do‘kon egasiga topshirayotganda yangi shaxsiy parol o‘rnatish uchun foydalaning.
            </p>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (newAdminPassword.trim().length < 6) {
                  showFlash('Yangi parol kamida 6 ta belgi bo‘lishi kerak');
                  return;
                }
                if (newAdminPassword !== confirmNewAdminPassword) {
                  showFlash('Yangi parollar bir xil emas');
                  return;
                }
                setPasswordChangeBusy(true);
                try {
                  const res = await fetch('/api/admin/change-password', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                      Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ newPassword: newAdminPassword.trim() }),
                  });
                  const data = (await res.json()) as { ok?: boolean; error?: string };
                  if (!res.ok) {
                    showFlash(data.error || 'Parolni yangilab bo‘lmadi');
                    return;
                  }
                  setNewAdminPassword('');
                  setConfirmNewAdminPassword('');
                  showFlash('Admin paroli muvaffaqiyatli yangilandi');
                } finally {
                  setPasswordChangeBusy(false);
                }
              }}
              className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
            >
              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1">
                  Yangi parol (kamida 6 belgi)
                </label>
                <input
                  type="password"
                  value={newAdminPassword}
                  onChange={(e) => setNewAdminPassword(e.target.value)}
                  className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1">
                  Yangi parolni tasdiqlang
                </label>
                <input
                  type="password"
                  value={confirmNewAdminPassword}
                  onChange={(e) => setConfirmNewAdminPassword(e.target.value)}
                  className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md"
                />
              </div>
              <button
                type="submit"
                disabled={passwordChangeBusy}
                className="ts-btn h-10 px-5 text-sm font-semibold text-[#111111] bg-[#EFECE6] border border-[#D4D4D0] rounded-md hover:bg-[#E2DFD7] cursor-pointer"
              >
                {passwordChangeBusy ? 'Yangilanmoqda...' : 'Parolni yangilash'}
              </button>
            </form>
          </div>
          </>
        )}
      </main>

      {/* ADD / EDIT PRODUCT MODAL */}
      {isProductModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
          onClick={() => setIsProductModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-[#E2DFD7] rounded-lg p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#EFECE6]">
              <h2 className="font-display text-lg font-semibold text-[#111111]">
                {editingProductId ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot qo‘shish'}
              </h2>
              <button
                type="button"
                onClick={() => setIsProductModalOpen(false)}
                className="p-2 text-[#4A4843] hover:text-[#111111] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A4843] mb-1">
                    Nomi (O‘zbekcha) *
                  </label>
                  <input
                    type="text"
                    required
                    value={prodNameUz}
                    onChange={(e) => setProdNameUz(e.target.value)}
                    placeholder="Masalan: Qora Zip-Xudi Dvoyka"
                    className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A4843] mb-1">
                    Nomi (Ruscha)
                  </label>
                  <input
                    type="text"
                    value={prodNameRu}
                    onChange={(e) => setProdNameRu(e.target.value)}
                    placeholder="Например: Чёрное зип-худи"
                    className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A4843] mb-1">
                    Artikul (SKU)
                  </label>
                  <input
                    type="text"
                    value={prodSku}
                    onChange={(e) => setProdSku(e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A4843] mb-1">
                    Kategoriya
                  </label>
                  <select
                    value={prodCategory}
                    onChange={(e) =>
                      setProdCategory(e.target.value as Exclude<ProductCategory, 'all'>)
                    }
                    className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md"
                  >
                    <option value="outerwear">Ustki kiyim</option>
                    <option value="denim">Jinsi va shimlar</option>
                    <option value="casual">Xudi va dvoyka</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A4843] mb-1">
                    Amaldagi narx (so‘m) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1000}
                    step={1000}
                    value={prodPrice}
                    onChange={(e) => setProdPrice(e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A4843] mb-1">
                    Eski narx (skidka uchun, ixtiyoriy)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={prodOldPrice}
                    onChange={(e) => setProdOldPrice(e.target.value)}
                    placeholder="Masalan: 790000"
                    className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md tabular-nums"
                  />
                </div>
              </div>

              {/* Photo Selection or Upload */}
              <div className="p-4 bg-[#FAFAFA] border border-[#E5E5E3] rounded-md space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#111111]">
                    Mahsulot rasmi
                  </span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#111111] rounded-md hover:bg-[#2A2A28] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadBusy ? 'Yuklanmoqda...' : 'Qurilmadan yuklash'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageFileUpload}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap gap-2">
                  {STUDIO_GALLERY_IMAGES.map((img) => (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => setProdImage(img.url)}
                      className={`p-1 rounded-md border cursor-pointer ${
                        prodImage === img.url
                          ? 'border-[#111111] ring-2 ring-[#111111]'
                          : 'border-[#E2DFD7]'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={img.label}
                        className="w-12 h-14 object-contain bg-white rounded-sm"
                      />
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={prodImage}
                  onChange={(e) => setProdImage(e.target.value)}
                  placeholder="/assets/hero/look_1.jpg"
                  className="w-full h-9 px-3 text-xs bg-white border border-[#D4D4D0] rounded-md"
                />
              </div>

              {/* Sizes */}
              <div>
                <span className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  O‘lchamlar
                </span>
                <div className="flex flex-wrap gap-2">
                  {ALL_SIZES.map((sz) => {
                    const active = prodSizes.includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() =>
                          setProdSizes((prev) =>
                            prev.includes(sz) ? prev.filter((x) => x !== sz) : [...prev, sz]
                          )
                        }
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer ${
                          active
                            ? 'bg-[#111111] text-white border-[#111111]'
                            : 'bg-white text-[#4A4843] border-[#D4D4D0]'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Colors */}
              <div>
                <span className="block text-xs font-semibold text-[#4A4843] mb-1.5">
                  Ranglar
                </span>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {prodColors.map((clr) => (
                    <span
                      key={clr.id}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs bg-[#F4F4F2] border border-[#E2DFD7] rounded-md"
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: clr.hex }}
                      />
                      <span>{clr.nameUz}</span>
                      {prodColors.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setProdColors((prev) => prev.filter((c) => c.id !== clr.id))
                          }
                          className="text-[#666664] hover:text-[#B82925] cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={newColorHex}
                    onChange={(e) => setNewColorHex(e.target.value)}
                    className="w-9 h-9 p-0.5 border border-[#D4D4D0] rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={newColorName}
                    onChange={(e) => setNewColorName(e.target.value)}
                    placeholder="Rang nomi (masalan: To‘q ko‘k)"
                    className="flex-1 h-9 px-3 text-xs border border-[#D4D4D0] rounded-md"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newColorName.trim()) return;
                      setProdColors((prev) => [
                        ...prev,
                        {
                          id: `c-${Date.now()}`,
                          nameUz: newColorName.trim(),
                          nameRu: newColorName.trim(),
                          hex: newColorHex,
                        },
                      ]);
                      setNewColorName('');
                    }}
                    className="h-9 px-3 text-xs font-semibold bg-[#F4F4F2] border border-[#D4D4D0] rounded-md hover:border-[#111111] cursor-pointer"
                  >
                    + Rang
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A4843] mb-1">
                    Mato tarkibi
                  </label>
                  <input
                    type="text"
                    value={prodCompUz}
                    onChange={(e) => setProdCompUz(e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#D4D4D0] rounded-md"
                  />
                </div>
                <div className="flex items-end gap-5 pb-2">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prodIsNew}
                      onChange={(e) => setProdIsNew(e.target.checked)}
                      className="w-4 h-4 accent-[#111111]"
                    />
                    <span>“Yangi” belgisi</span>
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prodInStock}
                      onChange={(e) => setProdInStock(e.target.checked)}
                      className="w-4 h-4 accent-[#111111]"
                    />
                    <span>Sotuvda mavjud</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4843] mb-1">
                  Tavsif
                </label>
                <textarea
                  rows={2}
                  value={prodDescUz}
                  onChange={(e) => setProdDescUz(e.target.value)}
                  placeholder="Mahsulot haqida qisqacha ma'lumot..."
                  className="w-full p-3 text-sm border border-[#D4D4D0] rounded-md"
                />
              </div>

              <div className="pt-4 border-t border-[#EFECE6] flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="h-10 px-4 text-xs font-semibold text-[#4A4843] bg-[#F4F4F2] rounded-md cursor-pointer"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  disabled={saveBusy}
                  className="ts-btn inline-flex items-center gap-2 h-10 px-5 text-xs font-semibold text-white bg-[#111111] rounded-md cursor-pointer"
                >
                  <Tag className="w-3.5 h-3.5" />
                  <span>{saveBusy ? 'Saqlanmoqda...' : 'Saqlash'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
