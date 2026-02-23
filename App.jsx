import React, { useState, useEffect } from 'react';
import {
  Bell,
  Menu,
  User,
  Trash2,
  Edit,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  XCircle,
  Monitor,
  CreditCard,
  Coffee,
  Plus,
  Minus,
  LogOut,
  Printer,
  Save,
  History,
  RotateCcw,
  PauseCircle,
  PlayCircle,
  Lock,
  Wallet,
  Calculator,
  Coins,
  FileText,
  ShoppingBag,
  FilePlus,
  Package,
  RefreshCw,
  Sparkles,
  BrainCircuit,
  Keyboard,
  Settings,
  MapPin,
  Phone,
} from 'lucide-react';

// --- 0. API Configuration ---
const apiKey = '';

// --- 1. Mock Database (TEA PLUS Menu) ---
const CATEGORIES = [
  { name: '紅茶系列', en: 'Black Tea' },
  { name: '綠茶系列', en: 'Green Tea' },
  { name: '烏龍系列', en: 'Oolong Tea' },
  { name: '奶蓋系列', en: 'Milk Foam' },
  { name: '無茶系列', en: 'Caffeine-Free' },
  { name: '其他', en: 'Others' },
];

const PRODUCTS = [
  // --- Black Tea ---
  { id: 101, code: 'B1', name: '錫蘭紅茶', en: 'Ceylon Black Tea', price: 800, cat: '紅茶系列' },
  { id: 102, code: 'B2', name: '錫蘭奶茶', en: 'Ceylon Milk Tea', price: 1400, cat: '紅茶系列' },
  { id: 103, code: 'B3', name: '珍珠奶茶', en: 'Pearl Milk Tea', price: 1700, cat: '紅茶系列', recommend: true },
  { id: 104, code: 'B4', name: '仙草凍奶茶', en: 'Grass Jelly Milk Tea', price: 1700, cat: '紅茶系列' },
  { id: 105, code: 'B5', name: '紅茶拿鐵', en: 'Ceylon Black Tea Latte', price: 1500, cat: '紅茶系列' },
  { id: 106, code: 'B6', name: '珍珠紅茶拿鐵', en: 'Pearl Black Tea Latte', price: 1800, cat: '紅茶系列' },
  { id: 107, code: 'B7', name: '芋香紅茶拿鐵', en: 'Taro Black Tea Latte', price: 1800, cat: '紅茶系列', recommend: true },
  { id: 108, code: 'B8', name: '百香紅茶', en: 'Passion Fruit Black Tea', price: 1400, cat: '紅茶系列' },
  { id: 109, code: 'B9', name: '冬瓜紅茶', en: 'White Gourd Black Tea', price: 1400, cat: '紅茶系列' },
  { id: 110, code: 'B10', name: '豆漿紅茶', en: 'Soy Milk Black Tea', price: 1200, cat: '紅茶系列', recommend: true },
  { id: 111, code: 'B11', name: '豆漿奶茶', en: 'Soy Milk Milk Tea', price: 1400, cat: '紅茶系列' },

  // --- Green Tea ---
  { id: 201, code: 'G1', name: '茉香綠茶', en: 'Jasmine Green Tea', price: 1000, cat: '綠茶系列' },
  { id: 202, code: 'G2', name: '茉莉奶綠', en: 'Jasmine Green Milk Tea', price: 1500, cat: '綠茶系列' },
  { id: 203, code: 'G3', name: '珍珠茉莉奶綠', en: 'Pearl Green Milk Tea', price: 1800, cat: '綠茶系列' },
  { id: 204, code: 'G4', name: '茉莉拿鐵', en: 'Jasmine Green Tea Latte', price: 1600, cat: '綠茶系列' },
  { id: 205, code: 'G5', name: '珍珠茉莉拿鐵', en: 'Pearl Green Tea Latte', price: 1900, cat: '綠茶系列' },
  { id: 206, code: 'G6', name: '芋香茉莉拿鐵', en: 'Taro Green Tea Latte', price: 1900, cat: '綠茶系列' },
  { id: 207, code: 'G7', name: '柳橙綠茶', en: 'Orange Green Tea', price: 1500, cat: '綠茶系列' },
  { id: 208, code: 'G8', name: '百香綠茶', en: 'Passion Fruit Green Tea', price: 1500, cat: '綠茶系列' },
  { id: 209, code: 'G9', name: '荔枝百香綠茶', en: 'Lychee Passion Fruit Green Tea', price: 1500, cat: '綠茶系列' },
  { id: 210, code: 'G10', name: '芒果綠茶', en: 'Mango Green Tea', price: 1500, cat: '綠茶系列' },
  { id: 211, code: 'G11', name: '芒果椰果綠茶', en: 'Mango Green Tea with Coconut Jelly', price: 1800, cat: '綠茶系列' },
  { id: 212, code: 'G12', name: '新鮮水果茶', en: 'Fruit Tea', price: 1700, cat: '綠茶系列', recommend: true },
  { id: 213, code: 'G13', name: '金桔檸檬綠茶', en: 'Kumquat Lemon Green Tea', price: 1500, cat: '綠茶系列' },

  // --- Oolong Tea ---
  { id: 301, code: 'O1', name: '四季春', en: 'Four Seasons Tea', price: 1000, cat: '烏龍系列' },
  { id: 302, code: 'O2', name: '荔枝四季春茶', en: 'Lychee Four Seasons Tea', price: 1500, cat: '烏龍系列' },
  { id: 303, code: 'O3', name: '冬瓜四季春茶', en: 'White Gourd Four Seasons Tea', price: 1500, cat: '烏龍系列', recommend: true },
  { id: 304, code: 'O4', name: '珍珠冬瓜四季春', en: 'Pearl White Gourd Four Seasons Tea', price: 1800, cat: '烏龍系列' },
  { id: 305, code: 'O5', name: '柳橙四季春茶', en: 'Orange Four Seasons Tea', price: 1500, cat: '烏龍系列' },
  { id: 306, code: 'O6', name: 'QQ果果四季春茶', en: 'QQ Passion Fruit Mango Four Seasons Tea', price: 1800, cat: '烏龍系列' },

  // --- Milk Foam ---
  { id: 401, code: 'M1', name: '奶蓋紅茶', en: 'Milk Foam Ceylon Black Tea', price: 1500, cat: '奶蓋系列' },
  { id: 402, code: 'M2', name: '奶蓋綠茶', en: 'Milk Foam Jasmine Green Tea', price: 1600, cat: '奶蓋系列' },
  { id: 403, code: 'M3', name: '奶蓋四季春茶', en: 'Milk Foam Four Seasons Tea', price: 1600, cat: '奶蓋系列' },
  { id: 404, code: 'M4', name: '奶蓋荔枝四季春', en: 'Milk Foam Lychee Four Seasons Tea', price: 1900, cat: '奶蓋系列' },
  { id: 405, code: 'M5', name: '奶蓋荔枝百香綠', en: 'Milk Foam Lychee Passion Fruit Green Tea', price: 1900, cat: '奶蓋系列' },

  // --- Caffeine-Free ---
  { id: 501, code: 'W1', name: '檸檬冬瓜', en: 'White Gourd Lemon Drink', price: 1100, cat: '無茶系列' },
  { id: 502, code: 'W2', name: '冬瓜仙草', en: 'White Gourd with Grass Jelly', price: 1200, cat: '無茶系列' },
  { id: 503, code: 'W3', name: '冬瓜拿鐵', en: 'White Gourd Latte', price: 1500, cat: '無茶系列' },

  // --- Toppings ---
  { id: 601, code: 'Z1', name: '珍珠 (單點)', en: 'Pearl', price: 300, cat: '副料' },
  { id: 602, code: 'Z2', name: '椰果 (單點)', en: 'Coconut Jelly', price: 300, cat: '副料' },
  { id: 603, code: 'Z3', name: 'QQ (單點)', en: 'Pearl+Coconut', price: 300, cat: '副料' },
  { id: 604, code: 'Z4', name: '仙草凍 (單點)', en: 'Grass Jelly', price: 300, cat: '副料' },

  // --- Others ---
  { id: 701, code: 'OT1', name: '運費', en: 'Delivery Fee', price: 500, cat: '其他' },
];

const MOCK_PENDING_ORDERS = [
  {
    id: 'UB-8521',
    source: 'UBER',
    items: [{ name: '珍珠奶茶', mods: '半糖/少冰/珍珠x1', unitPrice: 2210, quantity: 2 }],
    total: 4420,
    status: 'PAID',
    time: '14:20',
  },
  {
    id: 'WEB-005',
    source: 'WEB',
    items: [{ name: '四季春', mods: '無糖/去冰', unitPrice: 1000, quantity: 5 }],
    total: 5000,
    status: 'UNPAID',
    customer: 'Mr. Chen',
    phone: '077-123-4567',
    address: 'No. 88, Tea Road, Colombo 03',
    time: '14:22',
  },
  {
    id: 'WEB-007',
    source: 'WEB',
    items: [
      { name: '百香綠茶', mods: '半糖/少冰/椰果x1', unitPrice: 1800, quantity: 2 },
      { name: '珍珠奶茶', mods: '全糖/去冰/珍珠x2', unitPrice: 2300, quantity: 1 },
      { name: '錫蘭紅茶', mods: '無糖/溫', unitPrice: 800, quantity: 3 },
    ],
    total: 8300,
    status: 'UNPAID',
    customer: 'Ms. Lin',
    phone: '071-987-6543',
    address: 'Block B, City Mall, Colombo',
    time: '14:25',
  },
  {
    id: 'PM-9988',
    source: 'PICKME',
    items: [
      { name: '冬瓜拿鐵', mods: '正常/去冰', unitPrice: 1875, quantity: 2 },
      { name: '仙草凍奶茶', mods: '半糖/少冰', unitPrice: 2125, quantity: 1 },
    ],
    total: 5875,
    status: 'PAID',
    time: '14:30',
  },
];

const DENOMINATIONS = [5000, 1000, 500, 100, 50, 20];

export default function App() {
  // --- State Management ---
  const [shiftState, setShiftState] = useState('CLOSED');
  const [openingCash, setOpeningCash] = useState(0);

  const [view, setView] = useState('CASHIER');
  const [currentSource, setCurrentSource] = useState('STORE');
  const [cart, setCart] = useState([]);
  const [pendingOrders, setPendingOrders] = useState(MOCK_PENDING_ORDERS);
  const [completedOrders, setCompletedOrders] = useState([]);
  const [heldOrders, setHeldOrders] = useState([]);

  const [activeHeldOrderId, setActiveHeldOrderId] = useState(null);
  const [activeHeldOrderDisplayId, setActiveHeldOrderDisplayId] = useState(null);

  const [lastActiveItemId, setLastActiveItemId] = useState(null);
  const [editingCartItem, setEditingCartItem] = useState(null);

  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('紅茶系列');
  const [lastOrderNum, setLastOrderNum] = useState(100);

  // Modals visibility
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showHeldModal, setShowHeldModal] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [showOpenShiftModal, setShowOpenShiftModal] = useState(false);
  const [showCloseShiftModal, setShowCloseShiftModal] = useState(false);
  const [showSuspendModal, setShowSuspendModal] = useState(false);
  const [showClearCartModal, setShowClearCartModal] = useState(false);
  const [showQuantityModal, setShowQuantityModal] = useState(false);

  const [pinAction, setPinAction] = useState(null);
  const [pinTitle, setPinTitle] = useState('Admin');

  // --- Custom System Modal State (Replaces window.alert/confirm) ---
  const [systemModal, setSystemModal] = useState({
    isOpen: false,
    type: 'alert',
    message: '',
    onConfirm: null,
  });

  const showAlert = (message) => {
    setSystemModal({ isOpen: true, type: 'alert', message, onConfirm: null });
  };

  const showConfirm = (message, onConfirm) => {
    setSystemModal({ isOpen: true, type: 'confirm', message, onConfirm });
  };

  const closeSystemModal = () => {
    setSystemModal({ ...systemModal, isOpen: false });
  };

  const handleSystemModalConfirm = () => {
    if (systemModal.onConfirm) systemModal.onConfirm();
    closeSystemModal();
  };

  // Auto-exit edit mode if cart becomes empty
  useEffect(() => {
    if (cart.length === 0 && activeHeldOrderId) {
      setActiveHeldOrderId(null);
      setActiveHeldOrderDisplayId(null);
    }
  }, [cart, activeHeldOrderId]);

  // --- Core Logic ---

  const getPrice = (basePrice) => {
    if (currentSource === 'UBER') return Math.ceil(basePrice * 1.3);
    if (currentSource === 'PICKME') return Math.ceil(basePrice * 1.25);
    return basePrice;
  };

  const addToCart = (product, modifiers, toppingsPrice, configuration = {}) => {
    const basePrice = getPrice(product.price);
    const unitPrice = basePrice + toppingsPrice;

    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) =>
          item.id === product.id &&
          item.modifiers === modifiers &&
          item.source === currentSource &&
          item.isPrinted === false
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += 1;
        setLastActiveItemId(newCart[existingItemIndex].cartId);
        return newCart;
      }
      const newItem = {
        ...product,
        cartId: Date.now(),
        unitPrice,
        modifiers,
        configuration,
        source: currentSource,
        quantity: 1,
        isPrinted: false,
      };
      setLastActiveItemId(newItem.cartId);
      return [...prevCart, newItem];
    });
    setSelectedProduct(null);
  };

  const updateCartItem = (cartId, modifiers, toppingsPrice, configuration) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.cartId === cartId) {
          const basePrice = getPrice(item.price);
          return { ...item, modifiers, configuration, unitPrice: basePrice + toppingsPrice };
        }
        return item;
      })
    );
    setEditingCartItem(null);
    setLastActiveItemId(cartId);
  };

  const setQuantity = (cartId, newQty) => {
    setCart((prevCart) => {
      const targetItem = prevCart.find((item) => item.cartId === cartId);
      if (targetItem) {
        if (targetItem.isPrinted && newQty > targetItem.quantity) {
          showAlert(`⚠️ 操作無效！\n\n「${targetItem.name}」已經列印出單。\n\n为避免厨房重复制作，已印商品【只能减少，不能增加】。\n\n如需追加，请重新点选該商品加入新的一行。`);
          return prevCart;
        }
      }

      return prevCart
        .map((item) => {
          if (item.cartId === cartId) {
            return { ...item, quantity: Math.max(0, newQty) };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
    setLastActiveItemId(cartId);
  };

  const updateQuantity = (cartId, delta) => {
    const item = cart.find((i) => i.cartId === cartId);
    if (item) {
      setQuantity(cartId, item.quantity + delta);
    }
  };

  const handleCartItemClick = (item) => {
    if (item.isPrinted) {
      showAlert('⚠️ 已列印商品無法修改內容，請刪除後重點，或僅修改數量。');
      return;
    }
    setEditingCartItem(item);
  };

  const handleQuickAddQuantity = (amount) => {
    if (cart.length === 0) return;
    const targetId = lastActiveItemId || cart[cart.length - 1].cartId;
    const targetItem = cart.find((item) => item.cartId === targetId);
    if (targetItem) {
      updateQuantity(targetId, amount);
    } else if (cart.length > 0) {
      updateQuantity(cart[cart.length - 1].cartId, amount);
    }
  };

  const handleQuickSetQuantity = (targetQty) => {
    if (cart.length === 0) return;
    const targetId = lastActiveItemId || cart[cart.length - 1].cartId;
    const targetItem = cart.find((item) => item.cartId === targetId);
    if (targetItem) {
      setQuantity(targetId, targetQty);
    } else if (cart.length > 0) {
      setQuantity(cart[cart.length - 1].cartId, targetQty);
    }
  };

  const handleOpenQuantityKeyboard = () => {
    if (cart.length === 0) return;
    setShowQuantityModal(true);
  };

  const handleOpenSettings = () => {
    setPinTitle('後台管理驗證');
    setPinAction(() => () => {
      showAlert('已進入後台管理設定頁面 (模擬)');
    });
    setShowPinModal(true);
  };

  const handleClearCartClick = () => {
    if (cart.length === 0) return;
    setShowClearCartModal(true);
  };

  const confirmClearCart = () => {
    setCart([]);
    setLastActiveItemId(null);

    setActiveHeldOrderId(null);
    setActiveHeldOrderDisplayId(null);

    setShowClearCartModal(false);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  // --- Printing Simulation ---
  const simulatePrePrint = (displayId, items, isAddOn = false) => {
    const itemsToPrint = items.filter((i) => !i.isPrinted);
    if (itemsToPrint.length === 0) {
      showAlert('沒有新增的品項需要列印！');
      return;
    }
    let output = isAddOn
      ? `🖨️ [追加單列印 - 補單]\n========================\n*** 接續單號: ${displayId} ***\n`
      : `🖨️ [預定單列印 - 廚房先做]\n========================\n暫存單號: ${displayId}\n`;
    output += `注意：尚未付款 (NOT PAID)\n------------------------\n`;
    const totalCups = itemsToPrint.reduce((sum, item) => sum + item.quantity, 0);
    let currentCup = 1;
    itemsToPrint.forEach((item) => {
      for (let i = 0; i < item.quantity; i += 1) {
        output += isAddOn ? `[追加] 跟單:${displayId}\n` : `[預定/自取] 單號:${displayId}\n`;
        output += `杯數: (${currentCup}/${totalCups})\n${item.name}\n${item.modifiers}\n------------------------\n`;
        currentCup += 1;
      }
    });
    const addOnTotal = itemsToPrint.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const fullTotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    output += `\n[白單] 本次追加金額: Rs.${addOnTotal}\n整單總金額: Rs.${fullTotal}\n========================`;
    showAlert(output);
  };

  const simulateLabelPrinting = (orderId, items, source, orderDetails = {}) => {
    let output = '🖨️ [正式出單 - 杯貼與收據]\n========================\n';
    const totalCups = items.reduce((sum, item) => sum + (item.quantity || item.qty), 0);
    let currentCup = 1;

    const customerName =
      typeof orderDetails === 'string'
        ? orderDetails
        : orderDetails.name || orderDetails.customer || '';
    const { phone, address } = typeof orderDetails === 'object' ? orderDetails : {};

    items.forEach((item) => {
      const qty = item.quantity || item.qty;
      const mods = item.modifiers || item.mods;
      for (let i = 0; i < qty; i += 1) {
        if (source === 'UBER') output += `[UBER] ${orderId}\n`;
        else if (source === 'WEB') {
          output += `[網訂] ${orderId}\n`;
          if (customerName) output += `客戶: ${customerName}\n`;
          if (phone) output += `電話: ${phone}\n`;
          if (address) output += `地址: ${address}\n`;
        } else if (source === 'PICKME') output += `[PickMe] ${orderId}\n`;
        else if (source === 'PICKUP') output += `[自取] #${orderId}\n`;
        else output += `[現場] #${orderId}\n`;

        output += `杯數: (${currentCup}/${totalCups})\n${item.name}\n${mods}\n------------------------\n`;
        currentCup += 1;
      }
    });

    const paymentStatus = source === 'WEB' ? '現場付款 / Pay on Pickup' : '已結帳 / PAID';

    output += `\n[收據] 總金額: Rs.${items.reduce(
      (s, i) => s + i.unitPrice * (i.quantity || i.qty),
      0
    )}\n${paymentStatus}\n========================`;
    showAlert(output);
  };

  // --- Suspend / Pre-order Logic ---
  const handleSuspendClick = () => {
    if (cart.length === 0) return;
    setShowSuspendModal(true);
  };

  const executeSuspend = (shouldPrint) => {
    const holdId = activeHeldOrderId || Date.now();
    const displayId =
      activeHeldOrderDisplayId || `T-${Math.floor(Math.random() * 9000) + 1000}`;

    if (activeHeldOrderId && shouldPrint) {
      simulatePrePrint(displayId, cart, true);
    } else if (shouldPrint) {
      simulatePrePrint(displayId, cart, false);
    } else if (!activeHeldOrderId) {
      showAlert(`💾 訂單已暫存 (單號: ${displayId}) - 未列印`);
    }

    const updatedItems = shouldPrint ? cart.map((i) => ({ ...i, isPrinted: true })) : cart;
    const newOrderData = {
      id: holdId,
      displayId,
      items: updatedItems,
      source: currentSource,
      total: cartTotal,
      time: new Date().toLocaleTimeString(),
      isPrinted: shouldPrint,
      type: shouldPrint ? 'PREORDER' : 'SUSPEND',
    };
    setHeldOrders((prev) => {
      const others = prev.filter((o) => o.id !== holdId);
      return [...others, newOrderData];
    });
    setCart([]);
    setActiveHeldOrderId(null);
    setActiveHeldOrderDisplayId(null);
    setShowSuspendModal(false);
  };

  const handlePreOrder = () => {
    if (cart.length === 0) return;
    if (activeHeldOrderId) {
      executeSuspend(true);
      return;
    }
    const holdId = Date.now();
    const displayId = `P-${Math.floor(Math.random() * 9000) + 1000}`;
    simulatePrePrint(displayId, cart, false);
    const itemsMarkedPrinted = cart.map((i) => ({ ...i, isPrinted: true }));
    const newOrder = {
      id: holdId,
      displayId,
      items: itemsMarkedPrinted,
      source: currentSource,
      total: cartTotal,
      time: new Date().toLocaleTimeString(),
      isPrinted: true,
      type: 'PREORDER',
    };
    setHeldOrders([...heldOrders, newOrder]);
    setCart([]);
  };

  const handleResumeOrder = (heldOrder) => {
    setCart(heldOrder.items);
    setCurrentSource(heldOrder.source);
    setActiveHeldOrderId(heldOrder.id);
    setActiveHeldOrderDisplayId(heldOrder.displayId);
    setHeldOrders(heldOrders.filter((o) => o.id !== heldOrder.id));
    setShowHeldModal(false);
  };

  const finalizeCheckout = () => {
    const newNum = lastOrderNum + 1;
    setLastOrderNum(newNum);
    const hasUnprintedItems = cart.some((i) => !i.isPrinted);
    if (activeHeldOrderDisplayId && !hasUnprintedItems) {
      showAlert(`💰 結帳完成！ (Rs.${cartTotal})\n\nℹ️ [${activeHeldOrderDisplayId}] 已全數列印過，不再重複出單。`);
    } else {
      simulateLabelPrinting(newNum, cart, currentSource);
    }
    const newOrder = {
      id: Date.now(),
      queueNum: newNum,
      items: cart,
      total: cartTotal,
      source: currentSource,
      time: new Date().toLocaleTimeString(),
      status: 'COMPLETED',
    };
    setCompletedOrders([...completedOrders, newOrder]);
    setCart([]);
    setActiveHeldOrderId(null);
    setActiveHeldOrderDisplayId(null);
    setCurrentSource('STORE');
    setShowCheckoutModal(false);
  };

  // --- Helpers ---
  const handleRecallOrder = (order) => {
    const executeRecall = () => {
      const newCart = order.items.map((item) => ({ ...item, cartId: Date.now() + Math.random() }));
      setCart(newCart);
      setCurrentSource(order.source);
      setCompletedOrders((prev) =>
        prev.map((o) => (o.id === order.id ? { ...o, status: 'VOID' } : o))
      );
      setShowHistoryModal(false);
    };

    if (cart.length > 0) {
      showConfirm('購物車內尚有商品，是否清空並載入舊單？', executeRecall);
    } else {
      executeRecall();
    }
  };

  const handleVoidOrder = (order) => {
    setPinTitle('訂單作廢權限驗證');
    setPinAction(() => () => {
      setCompletedOrders((prev) =>
        prev.map((o) => (o.id === order.id ? { ...o, status: 'VOID' } : o))
      );
      setShowHistoryModal(false);
      showAlert(`🗑️ 訂單 #${order.queueNum} 已由管理員強制此廢。`);
    });
    setShowPinModal(true);
  };

  const handlePinSuccess = () => {
    setShowPinModal(false);
    if (pinAction) pinAction();
    setPinAction(null);
  };

  const initiateCloseShift = () => {
    setPinTitle('交班結帳權限驗證');
    setPinAction(() => () => {
      setShowCloseShiftModal(true);
    });
    setShowPinModal(true);
  };

  const handleOpenShift = (amount) => {
    setOpeningCash(amount);
    setShiftState('OPEN');
    setShowOpenShiftModal(false);
    setCompletedOrders([]);
    showAlert(`🔔 開班成功！\n\n錢櫃預備金: Rs.${amount}`);
  };

  const handleCloseShiftConfirm = (actualCash) => {
    const dateStr = new Date().toISOString().split('T')[0];
    setShowCloseShiftModal(false);
    setShiftState('CLOSED');
    setCart([]);
    setOpeningCash(0);
    showAlert(`✅ 交班完成！\n\n系統已自動備份至 D:/POS_Backup/${dateStr}/\n系統將登出。`);
  };

  const handleAcceptOrder = (order) => {
    const processOrder = () => {
      const newNum = lastOrderNum + 1;
      setLastOrderNum(newNum);
      setPendingOrders(pendingOrders.filter((o) => o.id !== order.id));

      // If external order (WEB, UBER, PICKME), use original ID. Store/Pickup use queue number.
      const labelId = ['STORE', 'PICKUP'].includes(order.source) ? newNum : order.id;

      simulateLabelPrinting(labelId, order.items, order.source, order);
      setCompletedOrders([
        ...completedOrders,
        {
          id: Date.now(),
          queueNum: newNum,
          items: order.items,
          total: order.total,
          source: order.source,
          time: new Date().toLocaleTimeString(),
          status: 'COMPLETED',
        },
      ]);
    };

    if (order.source === 'WEB' && order.status === 'UNPAID') {
      const customerInfo = `訂單: ${order.id} / 客戶: ${order.customer || '未知'}`;
      const contactInfo = order.phone ? `\n電話: ${order.phone}` : '';
      const addrInfo = order.address ? `\n地址: ${order.address}` : '';

      showConfirm(
        `⚠️ [防呆警示]\n${customerInfo}${contactInfo}${addrInfo}\n--------------------------------\n此訂單尚未付款！\n總金額: Rs.${order.total}\n\n若是【外送】或【稍後自取】，請確認已記錄。\n\n確定要接單列印嗎？`,
        processOrder
      );
    } else {
      processOrder();
    }
  };

  const handleRejectOrder = (order) => {
    showConfirm(
      `⛔️ 確定要拒絕此訂單 (${order.id}) 嗎？\n\n拒絕後訂單將從列表中移除，此操作無法復原。`,
      () => {
        setPendingOrders((prev) => prev.filter((o) => o.id !== order.id));
      }
    );
  };

  // --- Components ---
  const SystemModal = () => {
    if (!systemModal.isOpen) return null;
    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] backdrop-blur-sm">
        <div className="bg-gray-800 w-[450px] max-h-[85vh] flex flex-col rounded-2xl border border-gray-600 shadow-2xl overflow-hidden animate-in zoom-in-95">
          <div className="bg-gray-900 p-4 border-b border-gray-700 font-bold text-white flex items-center gap-2 shrink-0">
            {systemModal.type === 'confirm' ? (
              <AlertCircle className="text-yellow-500" />
            ) : (
              <Sparkles className="text-blue-400" />
            )}
            {systemModal.type === 'confirm' ? '確認操作' : '系統訊息'}
          </div>
          <div className="p-6 text-gray-200 whitespace-pre-wrap leading-relaxed font-medium overflow-y-auto">
            {systemModal.message}
          </div>
          <div className="p-4 bg-gray-900/50 flex gap-3 justify-end border-t border-gray-700 shrink-0">
            {systemModal.type === 'confirm' ? (
              <>
                <button
                  onClick={closeSystemModal}
                  className="px-5 py-2.5 rounded-xl hover:bg-gray-700 text-gray-400 font-bold transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleSystemModalConfirm}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-lg transition-colors"
                >
                  確認
                </button>
              </>
            ) : (
              <button
                onClick={closeSystemModal}
                className="w-full py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-bold transition-colors"
              >
                關閉
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  const CashCounter = ({ onConfirm, confirmText = '確認', title = '現金清點' }) => {
    const [counts, setCounts] = useState({ 5000: 0, 1000: 0, 500: 0, 100: 0, 50: 0, 20: 0 });
    const total = Object.entries(counts).reduce(
      (sum, [denom, count]) => sum + parseInt(denom, 10) * count,
      0
    );
    const updateCount = (denom, delta) => {
      setCounts((prev) => ({ ...prev, [denom]: Math.max(0, prev[denom] + delta) }));
    };
    return (
      <div className="bg-gray-800 rounded-2xl p-6 border border-gray-600 shadow-2xl w-[600px] max-h-[90vh] flex flex-col">
        <h2 className="text-2xl font-bold text-white mb-4 text-center border-b border-gray-700 pb-2">
          {title}
        </h2>
        <div className="grid grid-cols-2 gap-4 mb-4 flex-1 overflow-y-auto">
          {DENOMINATIONS.map((denom) => (
            <div
              key={denom}
              className="bg-gray-900 p-3 rounded-xl flex items-center justify-between border border-gray-700"
            >
              <span className="text-yellow-500 font-bold text-lg w-16">Rs.{denom}</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => updateCount(denom, -1)}
                  className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center"
                >
                  <Minus size={16} />
                </button>
                <span className="w-8 text-center font-bold text-xl">{counts[denom]}</span>
                <button
                  onClick={() => updateCount(denom, 1)}
                  className="w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center"
                >
                  <Plus size={16} />
                </button>
              </div>
              <span className="text-gray-400 w-20 text-right text-sm">= {denom * counts[denom]}</span>
            </div>
          ))}
        </div>
        <div className="bg-gray-900 p-4 rounded-xl border border-gray-600 mb-4 flex justify-between items-center">
          <span className="text-gray-300">總金額 Total</span>
          <span className="text-3xl font-bold text-green-400">Rs.{total}</span>
        </div>
        <button
          onClick={() => onConfirm(total)}
          className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-lg shadow-lg"
        >
          {confirmText}
        </button>
      </div>
    );
  };

  const CloseShiftModal = () => {
    const [step, setStep] = useState(1);
    const [actualCash, setActualCash] = useState(0);
    const todaySales = completedOrders
      .filter((o) => o.status !== 'VOID')
      .reduce((sum, o) => sum + o.total, 0);
    const expectedTotal = openingCash + todaySales;
    const variance = actualCash - expectedTotal;

    if (step === 1)
      return (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[70] backdrop-blur-md">
          <div className="relative">
            <button
              onClick={() => setShowCloseShiftModal(false)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300"
            >
              <XCircle size={32} />
            </button>
            <CashCounter
              title="交班：清點現金"
              confirmText="確認清點金額"
              onConfirm={(total) => {
                setActualCash(total);
                setStep(2);
              }}
            />
          </div>
        </div>
      );
    return (
      <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[70] backdrop-blur-md">
        <div className="bg-gray-800 w-[500px] rounded-2xl overflow-hidden border border-gray-600 shadow-2xl">
          <div className="bg-gray-900 p-6 border-b border-gray-700 flex justify-between items-center">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <LogOut /> 交班結帳報告
            </h2>
            <button onClick={() => setShowCloseShiftModal(false)}>
              <XCircle className="text-gray-500 hover:text-white" />
            </button>
          </div>
          <div className="p-8 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-700/50 p-4 rounded-xl">
                <div className="text-gray-400 text-sm mb-1">開店預備金</div>
                <div className="text-xl font-bold text-white">Rs.{openingCash}</div>
              </div>
              <div className="bg-gray-700/50 p-4 rounded-xl">
                <div className="text-gray-400 text-sm mb-1">今日總營收</div>
                <div className="text-xl font-bold text-green-400">+ Rs.{todaySales}</div>
              </div>
            </div>
            <div className="border-t border-gray-700 pt-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">系統應有 (Expected)</span>
                <span className="text-2xl font-bold text-white">Rs.{expectedTotal}</span>
              </div>
              <div className="flex justify-between items-center text-yellow-500">
                <span className="">實際清點 (Actual)</span>
                <span className="text-2xl font-bold">Rs.{actualCash}</span>
              </div>
            </div>
            <div
              className={`p-3 rounded-lg flex justify-between items-center ${
                variance === 0 ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'
              }`}
            >
              <span className="font-bold text-sm">帳務差異 (Variance)</span>
              <span className="font-bold text-lg">{variance > 0 ? '+' : ''}{variance}</span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-4 bg-gray-700 hover:bg-gray-600 rounded-xl font-bold"
              >
                重新清點
              </button>
              <button
                onClick={() => handleCloseShiftConfirm(actualCash, expectedTotal, variance)}
                className="flex-[2] py-4 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold shadow-lg flex items-center justify-center gap-2"
              >
                <Save size={20} /> 確認結帳
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // --- New Quantity Input Modal ---
  const QuantityModal = ({ onClose, onConfirm }) => {
    const [val, setVal] = useState('');
    const handleNum = (n) => setVal((prev) => prev + n);
    const handleClear = () => setVal('');
    const handleConfirm = () => {
      const qty = parseInt(val, 10);
      if (qty > 0) onConfirm(qty);
      onClose();
    };

    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-gray-800 w-[350px] rounded-2xl flex flex-col overflow-hidden shadow-2xl border border-gray-600">
          <div className="bg-gray-900 p-4 text-center border-b border-gray-700">
            <div className="text-gray-400 mb-1">輸入數量</div>
            <div className="text-4xl font-bold text-white h-12 flex items-center justify-center">
              {val || <span className="text-gray-600">0</span>}
            </div>
          </div>
          <div className="p-4 grid grid-cols-3 gap-2 bg-gray-800">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <button
                key={n}
                onClick={() => handleNum(n.toString())}
                className="h-16 bg-gray-700 hover:bg-gray-600 rounded-xl text-2xl font-bold text-white transition-colors"
              >
                {n}
              </button>
            ))}
            <button
              onClick={handleClear}
              className="h-16 bg-red-900/30 hover:bg-red-900/50 text-red-400 rounded-xl font-bold text-lg"
            >
              C
            </button>
            <button
              onClick={() => handleNum('0')}
              className="h-16 bg-gray-700 hover:bg-gray-600 rounded-xl text-2xl font-bold text-white"
            >
              0
            </button>
            <button
              onClick={handleConfirm}
              className="h-16 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-lg"
            >
              OK
            </button>
          </div>
        </div>
      </div>
    );
  };

  const CheckoutModal = ({ total, onClose, onConfirm }) => {
    const [received, setReceived] = useState('');
    const change = (parseInt(received, 10) || 0) - total;
    const handleNum = (n) => setReceived((prev) => prev + n);
    const handleClear = () => setReceived('');
    const handleQuick = (n) => setReceived(n.toString());
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-gray-800 w-[800px] h-[600px] rounded-2xl flex overflow-hidden shadow-2xl border border-gray-600">
          <div className="w-1/3 bg-gray-900 p-6 flex flex-col justify-between border-r border-gray-700">
            <div>
              <div className="text-gray-400 mb-1">應收總額 Total</div>
              <div className="text-5xl font-bold text-red-500 mb-8">Rs.{total}</div>
              <div className="text-gray-400 mb-1">實收金額 Received</div>
              <div className="text-4xl font-bold text-white mb-8 border-b border-gray-600 pb-2 min-h-[50px]">
                {received ? `Rs.${received}` : ''}
              </div>
              <div className="text-gray-400 mb-1">找零 Change</div>
              <div className={`text-4xl font-bold ${change < 0 ? 'text-gray-500' : 'text-green-500'}`}>
                {change >= 0 ? `Rs.${change}` : '---'}
              </div>
            </div>
            <button onClick={onClose} className="py-4 text-gray-500 hover:text-white">
              取消結帳 (ESC)
            </button>
          </div>
          <div className="w-2/3 bg-gray-800 p-6 flex flex-col">
            <div className="grid grid-cols-4 gap-3 mb-6">
              <button
                onClick={() => handleQuick(total)}
                className="py-4 bg-blue-600/20 text-blue-400 border border-blue-600/50 rounded-lg font-bold"
              >
                剛好
              </button>
              <button
                onClick={() => handleQuick(1000)}
                className="py-4 bg-gray-700 hover:bg-gray-600 rounded-lg font-bold text-lg"
              >
                1000
              </button>
              <button
                onClick={() => handleQuick(2000)}
                className="py-4 bg-gray-700 hover:bg-gray-600 rounded-lg font-bold text-lg"
              >
                2000
              </button>
              <button
                onClick={() => handleQuick(5000)}
                className="py-4 bg-gray-700 hover:bg-gray-600 rounded-lg font-bold text-lg"
              >
                5000
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3 flex-1">
              {[7, 8, 9, 4, 5, 6, 1, 2, 3].map((n) => (
                <button
                  key={n}
                  onClick={() => handleNum(n.toString())}
                  className="bg-gray-700 hover:bg-gray-600 rounded-lg text-3xl font-bold text-white shadow"
                >
                  {n}
                </button>
              ))}
              <button
                onClick={() => handleNum('0')}
                className="bg-gray-700 hover:bg-gray-600 rounded-lg text-3xl font-bold text-white shadow"
              >
                0
              </button>
              <button
                onClick={() => handleNum('00')}
                className="bg-gray-700 hover:bg-gray-600 rounded-lg text-3xl font-bold text-white shadow"
              >
                00
              </button>
              <button
                onClick={handleClear}
                className="bg-red-900/40 hover:bg-red-900/60 text-red-400 rounded-lg text-2xl font-bold border border-red-900/50"
              >
                C
              </button>
            </div>
            <button
              disabled={change < 0}
              onClick={() => onConfirm(parseInt(received, 10))}
              className={`w-full mt-6 py-5 rounded-xl text-2xl font-bold shadow-lg transition-all ${
                change < 0
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-500 text-white'
              }`}
            >
              確認結帳 & 列印
            </button>
          </div>
        </div>
      </div>
    );
  };

  const PinModal = () => {
    const [pin, setPin] = useState('');
    const handlePinNum = (n) => {
      if (pin.length < 4) setPin((prev) => prev + n);
    };
    const checkPin = () => {
      if (pin === '8888') handlePinSuccess();
      else {
        showAlert('密碼錯誤！');
        setPin('');
      }
    };
    return (
      <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[80]">
        <div className="bg-gray-800 w-80 rounded-2xl overflow-hidden border border-gray-600 shadow-2xl">
          <div className="bg-red-600 p-4 text-center font-bold text-lg">{pinTitle}</div>
          <div className="p-6">
            <div className="bg-gray-900 h-12 rounded mb-4 flex items-center justify-center text-3xl tracking-widest text-white">
              {pin
                .split('')
                .map(() => '•')
                .join('')}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <button
                  key={n}
                  onClick={() => handlePinNum(n.toString())}
                  className="h-14 bg-gray-700 rounded text-xl font-bold hover:bg-gray-600"
                >
                  {n}
                </button>
              ))}
              <button
                onClick={() => setPin('')}
                className="h-14 bg-red-900/50 text-red-400 rounded font-bold"
              >
                C
              </button>
              <button
                onClick={() => handlePinNum('0')}
                className="h-14 bg-gray-700 rounded text-xl font-bold hover:bg-gray-600"
              >
                0
              </button>
              <button
                onClick={checkPin}
                className="h-14 bg-green-600 rounded text-xl font-bold hover:bg-green-500 text-white"
              >
                OK
              </button>
            </div>
            <button onClick={() => setShowPinModal(false)} className="w-full mt-4 text-gray-500">
              取消
            </button>
          </div>
        </div>
      </div>
    );
  };

  const HistoryModal = () => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-900 w-[800px] h-[600px] rounded-2xl border border-gray-700 flex flex-col">
        <div className="p-4 border-b border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <History /> 歷史訂單
          </h2>
          <button onClick={() => setShowHistoryModal(false)}>
            <XCircle className="text-gray-500 hover:text-white" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {completedOrders.length === 0 ? (
            <div className="text-center text-gray-500 mt-20">今日尚無訂單</div>
          ) : (
            completedOrders
              .slice()
              .reverse()
              .map((order) => (
                <div
                  key={order.id}
                  className={`p-4 rounded-lg flex justify-between items-center ${
                    order.status === 'VOID' ? 'bg-gray-800/50 opacity-50' : 'bg-gray-800'
                  }`}
                >
                  <div>
                    <div className="flex gap-2 items-center mb-1">
                      <span className="font-bold text-lg">#{order.queueNum}</span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${
                          order.source === 'UBER'
                            ? 'bg-green-900 text-green-400'
                            : 'bg-blue-900 text-blue-400'
                        }`}
                      >
                        {order.source}
                      </span>
                      {order.status === 'VOID' && (
                        <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded font-bold">
                          已作廢
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-400">{order.items.map((i) => i.name).join(', ')}</div>
                    <div className="text-xs text-gray-500">{order.time}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xl font-bold text-yellow-500 mr-2">Rs.{order.total}</div>
                    {order.status !== 'VOID' && (
                      <>
                        <button
                          onClick={() => handleRecallOrder(order)}
                          className="bg-blue-900/50 hover:bg-blue-900 text-blue-300 px-3 py-2 rounded text-sm flex items-center gap-1 border border-blue-800"
                        >
                          <RotateCcw size={14} /> 拉回
                        </button>
                        <button
                          onClick={() => handleVoidOrder(order)}
                          className="bg-red-900/50 hover:bg-red-900 text-red-300 px-3 py-2 rounded text-sm flex items-center gap-1 border border-red-800"
                        >
                          <Trash2 size={14} /> 作廢
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))
          )}
        </div>
      </div>
    </div>
  );

  const HeldModal = () => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-900 w-[600px] rounded-2xl border border-gray-700 flex flex-col max-h-[80vh]">
        <div className="p-4 border-b border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <PauseCircle /> 暫存/預定區 (Held Orders)
          </h2>
          <button onClick={() => setShowHeldModal(false)}>
            <XCircle className="text-gray-500 hover:text-white" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {heldOrders.length === 0 ? (
            <div className="text-center text-gray-500 mt-10">無暫存訂單</div>
          ) : (
            heldOrders.map((order) => (
              <div
                key={order.id}
                className="bg-gray-800 p-4 rounded-lg flex justify-between items-center border border-gray-700"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-bold ${
                        order.type === 'PREORDER'
                          ? 'bg-purple-900 text-purple-300'
                          : 'bg-yellow-900 text-yellow-300'
                      }`}
                    >
                      {order.type === 'PREORDER' ? '預定' : '暫存'}
                    </span>
                    <span className="font-bold text-white text-lg">{order.displayId}</span>
                  </div>
                  <div className="text-sm text-gray-400 mb-1">{order.time}</div>
                  <div className="font-bold">{order.items.length} 項商品</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-xl font-bold text-white">Rs.{order.total}</div>
                  <button
                    onClick={() => handleResumeOrder(order)}
                    className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded font-bold flex items-center gap-1"
                  >
                    <PlayCircle size={16} /> 取單/追加
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  // --- Suspend Option Modal ---
  const SuspendModal = () => (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[70] backdrop-blur-md">
      <div className="bg-gray-800 w-[400px] rounded-2xl overflow-hidden border border-gray-600 shadow-2xl">
        <div className="p-6 text-center">
          <div className="w-16 h-16 bg-yellow-900/50 text-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <PauseCircle size={40} />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">暫存訂單 (Suspend)</h2>
          <p className="text-gray-400 mb-6">
            確認要暫存此訂單嗎？<br />
            (此模式 <span className="text-red-400 font-bold">不列印</span> 單據)
          </p>
          <button
            onClick={() => executeSuspend(false)}
            className="w-full py-4 bg-yellow-600 hover:bg-yellow-500 text-white rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2"
          >
            <Save size={20} /> 確認暫存
          </button>
          <button
            onClick={() => setShowSuspendModal(false)}
            className="mt-4 text-sm text-gray-500 hover:text-white underline"
          >
            取消
          </button>
        </div>
      </div>
    </div>
  );

  // --- Clear Cart Modal ---
  const ClearCartModal = () => (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[80] backdrop-blur-md">
      <div className="bg-gray-800 w-96 rounded-2xl p-6 border border-gray-600 shadow-2xl text-center animate-in zoom-in-95 duration-200">
        <div className="w-16 h-16 bg-red-900/50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Trash2 size={40} />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">確定清空購物車？</h2>
        <p className="text-gray-400 mb-6">所有未結帳的商品將被移除，此動作無法復原。</p>

        <div className="flex gap-3">
          <button
            onClick={() => setShowClearCartModal(false)}
            className="flex-1 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-bold"
          >
            取消
          </button>
          <button
            onClick={confirmClearCart}
            className="flex-1 py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold shadow-lg"
          >
            確認清空
          </button>
        </div>
      </div>
    </div>
  );

  const ModifierModal = ({ product, onClose, editingItem }) => {
    // Check if topping or other
    const isTopping = product.cat === '副料區' || product.cat === '其他';

    // Init state
    const [sugar, setSugar] = useState(editingItem?.configuration?.sugar || (isTopping ? '-' : '100%'));
    const [ice, setIce] = useState(
      editingItem?.configuration?.ice || (isTopping ? '-' : '正常 Regular Ice')
    );
    const [toppings, setToppings] = useState(editingItem?.configuration?.toppings || {});

    const TOPPING_PRICE = 300;

    const handleConfirm = () => {
      let modStr = isTopping ? '單點' : `${sugar}/${ice}`;
      const toppingStr = Object.entries(toppings)
        .filter(([_, qty]) => qty > 0)
        .map(([name, qty]) => `${name}x${qty}`)
        .join(', ');
      if (toppingStr) modStr += ` / ${toppingStr}`;

      const totalToppingsCount = Object.values(toppings).reduce((a, b) => a + b, 0);
      const currentToppingsCost = totalToppingsCount * TOPPING_PRICE;

      const configuration = { sugar, ice, toppings };

      if (editingItem) {
        updateCartItem(editingItem.cartId, modStr, currentToppingsCost, configuration);
      } else {
        addToCart(product, modStr, currentToppingsCost, configuration);
      }

      onClose();
    };

    const updateToppingQty = (name, delta) => {
      setToppings((prev) => ({ ...prev, [name]: Math.max(0, (prev[name] || 0) + delta) }));
    };
    const currentToppingsCost = Object.values(toppings).reduce((a, b) => a + b, 0) * TOPPING_PRICE;

    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200">
        <div className="bg-gray-800 w-[600px] rounded-2xl shadow-2xl border border-gray-700 overflow-hidden flex flex-col max-h-[90vh]">
          <div className="p-5 bg-gray-900 border-b border-gray-700 flex justify-between items-center">
            <div>
              <div className="text-gray-400 text-sm mb-1">{product.cat}</div>
              <h2 className="text-2xl font-bold text-white">{product.name}</h2>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">單價</div>
              <div className="text-2xl font-bold text-yellow-500">Rs.{getPrice(product.price)}</div>
            </div>
          </div>

          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            {!isTopping && (
              <>
                <div>
                  <h3 className="text-gray-400 mb-3 font-bold flex items-center gap-2">
                    <Coffee size={18} /> 甜度 Sugar
                  </h3>
                  <div className="grid grid-cols-5 gap-3">
                    {['100%', '80%', '50%', '30%', '0%'].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setSugar(opt)}
                        className={`py-3 rounded-xl font-bold transition-all ${
                          sugar === opt
                            ? 'bg-blue-600 text-white shadow-lg scale-105'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-gray-400 mb-3 font-bold flex items-center gap-2">
                    <Coffee size={18} /> 冰塊 Ice
                  </h3>
                  <div className="grid grid-cols-4 gap-3">
                    {['多冰 More Ice', '正常 Regular Ice', '少冰 Less Ice', '去冰 No Ice'].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setIce(opt)}
                        className={`py-3 rounded-xl font-bold text-sm transition-all ${
                          ice === opt
                            ? 'bg-blue-600 text-white shadow-lg scale-105'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {!isTopping && (
              <div>
                <h3 className="text-gray-400 mb-3 font-bold flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-yellow-500"></div> 加料 Toppings (+Rs.300)
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {['Z1 珍珠 Pearl', 'Z2 椰果 Coconut Jelly', 'Z3 QQ (珍+椰)', 'Z4 仙草凍 Grass Jelly'].map(
                    (name) => (
                      <div
                        key={name}
                        className={`py-2 px-3 rounded-xl border-2 flex items-center justify-between ${
                          toppings[name] > 0
                            ? 'border-yellow-500 bg-yellow-500/10'
                            : 'border-gray-600 bg-gray-800'
                        }`}
                      >
                        <span className={toppings[name] > 0 ? 'text-yellow-500 font-bold' : 'text-gray-400'}>
                          {name}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateToppingQty(name, -1)}
                            className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center text-white"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-4 text-center text-white font-bold">{toppings[name] || 0}</span>
                          <button
                            onClick={() => updateToppingQty(name, 1)}
                            className="w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="p-5 bg-gray-900 border-t border-gray-700 flex gap-4">
            <button
              onClick={onClose}
              className="flex-1 py-4 bg-gray-700 hover:bg-gray-600 rounded-xl text-lg font-bold text-gray-300"
            >
              取消
            </button>
            <button
              onClick={handleConfirm}
              className="flex-[2] py-4 bg-blue-600 hover:bg-blue-500 rounded-xl text-lg font-bold text-white shadow-lg shadow-blue-900/50"
            >
              {editingItem ? '更新內容 (Update)' : isTopping ? '確認加入' : `確認加入 (Rs.${getPrice(product.price) + currentToppingsCost})`}
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (shiftState === 'CLOSED') {
    return (
      <div className="h-screen w-screen bg-gray-950 flex flex-col items-center justify-center text-white relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20">
          <div className="w-[800px] h-[800px] bg-blue-500 rounded-full blur-[200px] absolute -top-40 -left-40 animate-pulse"></div>
          <div className="w-[600px] h-[600px] bg-purple-500 rounded-full blur-[150px] absolute bottom-0 right-0"></div>
        </div>
        <div className="z-10 text-center">
          <div className="w-32 h-32 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-blue-900/50">
            <Lock size={64} />
          </div>
          <h1 className="text-5xl font-bold mb-4 tracking-wider">TEA PLUS POS</h1>
          <p className="text-gray-400 text-xl mb-12">系統已鎖定，請開始營業</p>
          <button
            onClick={() => setShowOpenShiftModal(true)}
            className="px-12 py-5 bg-white text-gray-900 rounded-full text-2xl font-bold hover:bg-gray-200 transition-all shadow-xl hover:scale-105 active:scale-95 flex items-center gap-3 mx-auto"
          >
            <Wallet size={28} /> 開始營業 (Open Shift)
          </button>
        </div>
        {showOpenShiftModal && (
          <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[70] backdrop-blur-md">
            <div className="relative">
              <button
                onClick={() => setShowOpenShiftModal(false)}
                className="absolute -top-12 right-0 text-white hover:text-gray-300"
              >
                <XCircle size={32} />
              </button>
              <CashCounter
                title="開店：輸入預備金張數"
                confirmText="開始營業"
                onConfirm={handleOpenShift}
              />
            </div>
          </div>
        )}
        <SystemModal />
      </div>
    );
  }

  if (view === 'CUSTOMER') {
    return (
      <div className="h-screen w-screen bg-black text-white flex overflow-hidden font-sans">
        <div className="w-2/3 border-r border-gray-800 p-10 flex flex-col">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-2xl font-bold">
              TP
            </div>
            <h1 className="text-4xl font-bold tracking-wider">TEA PLUS</h1>
          </div>
          <div className="flex-1 overflow-y-auto space-y-6 pr-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-600 space-y-4">
                <Monitor size={80} strokeWidth={1} />
                <p className="text-3xl font-light">Welcome to TEA PLUS</p>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div
                  key={item.cartId}
                  className="flex justify-between items-end border-b border-gray-800 pb-4 animate-in slide-in-from-left duration-500"
                >
                  <div>
                    <div className="text-4xl font-bold mb-2">
                      <span className="text-gray-500 text-2xl mr-3">{item.quantity}x</span>
                      {item.name}
                    </div>
                    <div className="text-2xl text-gray-400">{item.modifiers}</div>
                  </div>
                  <div className="text-4xl font-bold text-yellow-500">Rs.{item.unitPrice * item.quantity}</div>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="w-1/3 bg-gray-900 p-10 flex flex-col justify-between items-center text-center">
          <div className="w-full space-y-4">
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <span className="text-blue-400 font-bold tracking-widest text-sm uppercase">Recommended</span>
              <div className="h-48 mt-4 bg-gradient-to-br from-gray-700 to-gray-600 rounded-xl flex items-center justify-center text-gray-400">
                [季節新品海報輪播]
              </div>
            </div>
          </div>
          <div className="w-full">
            <div className="text-gray-400 text-2xl mb-2">Total Amount</div>
            <div className="text-7xl font-bold text-white mb-10 tracking-tight">Rs.{cartTotal}</div>
            <div className="bg-white p-4 rounded-2xl inline-block shadow-2xl">
              <div className="w-56 h-56 bg-gray-100 flex items-center justify-center text-gray-800 font-bold border-2 border-dashed border-gray-300">
                [Payment QR Code]
              </div>
            </div>
            <div className="flex justify-center gap-4 mt-6 text-gray-500">
              <div className="flex items-center gap-2">
                <CreditCard size={20} /> VISA/Master
              </div>
              <div className="flex items-center gap-2">PickMe Pay</div>
            </div>
          </div>
        </div>
        <button
          onClick={() => setView('CASHIER')}
          className="fixed bottom-5 left-5 bg-gray-800/50 hover:bg-gray-800 text-gray-500 px-4 py-2 rounded-full text-sm border border-gray-700 transition-colors"
        >
          回到店員端
        </button>
      </div>
    );
  }

  // --- Main Layout (Left: Menu/Grid, Right: Cart) ---
  return (
    <div className="h-screen w-screen bg-gray-950 text-white flex flex-row font-sans overflow-hidden">
      {/* LEFT CONTAINER: Header + Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* HEADER */}
        <div className="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-4 shrink-0 z-20">
          <div className="flex items-center gap-4">
            {/* Logo Area */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-lg shadow-lg shadow-blue-900/50">
                TP
              </div>
              <div>
                <div className="font-bold text-lg leading-none">TEA PLUS</div>
                <div className="text-xs text-gray-500 flex items-center gap-1">
                  <User size={10} /> Admin
                </div>
              </div>
            </div>

            <div className="h-8 w-px bg-gray-700 mx-2"></div>

            {/* Operational Buttons Group */}
            <div className="flex bg-gray-800 p-1 rounded-lg gap-2 ml-2">
              <button
                onClick={() => {
                  setCurrentSource('STORE');
                  setShowNotifications(false);
                }}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${
                  currentSource === 'STORE' && !showNotifications
                    ? 'bg-blue-600 text-white shadow'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                現場
              </button>
              <button
                onClick={handleSuspendClick}
                disabled={cart.length === 0}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${
                  cart.length === 0
                    ? 'text-gray-600 cursor-not-allowed'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                暫存
              </button>

              <button
                onClick={() => {
                  if (cart.length > 0) handlePreOrder();
                  setCurrentSource('PICKUP');
                  setShowNotifications(false);
                }}
                disabled={cart.length === 0 && !activeHeldOrderId}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all flex items-center gap-2 ${
                  currentSource === 'PICKUP' && !showNotifications
                    ? 'bg-blue-600 text-white shadow'
                    : cart.length === 0 && !activeHeldOrderId
                      ? 'text-gray-600 cursor-not-allowed'
                      : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                {activeHeldOrderId ? <FilePlus size={14} /> : <ShoppingBag size={14} />}
                {activeHeldOrderId ? '追加' : '自取 | 預定'}
              </button>

              <button
                onClick={() => setShowHeldModal(true)}
                className="px-4 py-1.5 rounded-md text-sm font-bold transition-all text-gray-400 hover:text-white hover:bg-gray-700 flex items-center gap-2"
              >
                取單
                {heldOrders.length > 0 && (
                  <span className="bg-blue-600 text-white text-[10px] px-1.5 rounded-full">
                    {heldOrders.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all flex items-center gap-2 ${
                  showNotifications
                    ? 'bg-gray-800 text-blue-400 border border-blue-900/30'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                線上訂購
                {pendingOrders.length > 0 && (
                  <span className="bg-red-500 text-white text-[10px] px-1.5 rounded-full">
                    {pendingOrders.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setShowHistoryModal(true)}
                className="px-4 py-1.5 rounded-md text-sm font-bold transition-all text-gray-400 hover:text-white hover:bg-gray-700"
              >
                歷史
              </button>
            </div>
          </div>
          {/* Right Side is empty */}
        </div>

        {/* CONTENT AREA: Sidebar + Grid */}
        <div className="flex-1 flex overflow-hidden relative">
          {/* Left Sidebar */}
          <div className="w-40 md:w-48 bg-gray-900 border-r border-gray-800 flex flex-col shrink-0">
            <div className="flex-1 overflow-y-auto">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`w-full text-left px-4 py-4 md:px-6 md:py-5 border-b border-gray-800 transition-all group ${
                    selectedCategory === cat.name
                      ? 'bg-gray-800 border-l-4 border-l-blue-500'
                      : 'hover:bg-gray-800'
                  }`}
                >
                  <div
                    className={`text-base md:text-lg font-bold ${
                      selectedCategory === cat.name
                        ? 'text-blue-400'
                        : 'text-gray-500 group-hover:text-gray-300'
                    }`}
                  >
                    {cat.name}
                  </div>
                  <div
                    className={`text-[10px] md:text-xs font-medium uppercase ${
                      selectedCategory === cat.name
                        ? 'text-blue-400/60'
                        : 'text-gray-600 group-hover:text-gray-500'
                    }`}
                  >
                    {cat.en}
                  </div>
                </button>
              ))}
            </div>

            {/* Bottom System & Settings Buttons */}
            <div className="p-2 border-t border-gray-800 flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setView('CUSTOMER')}
                  className="flex flex-col items-center justify-center py-2 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white rounded-lg transition-colors gap-1 border border-gray-700"
                >
                  <Monitor size={18} />
                  <span className="text-[10px] font-bold">客顯</span>
                </button>
                <button
                  onClick={initiateCloseShift}
                  className="flex flex-col items-center justify-center py-2 bg-red-900/20 hover:bg-red-900/40 text-red-300 rounded-lg border border-red-900/30 transition-colors gap-1"
                >
                  <LogOut size={18} />
                  <span className="text-[10px] font-bold">交班</span>
                </button>
              </div>

              <button
                onClick={handleOpenSettings}
                className="w-full flex flex-col items-center justify-center py-3 text-gray-500 hover:text-white hover:bg-gray-800 rounded-lg transition-colors gap-1"
              >
                <Settings size={20} />
                <span className="text-xs font-bold">後台管理</span>
              </button>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1 bg-gray-950 flex flex-col min-w-0">
            <div className="flex-1 p-6 overflow-y-auto">
              {activeHeldOrderDisplayId && (
                <div className="mb-6 px-4 py-3 rounded-lg flex items-center gap-3 font-bold border bg-purple-900/20 text-purple-300 border-purple-500/20 animate-pulse">
                  <Edit size={20} />
                  正在編輯預定單：{activeHeldOrderDisplayId} (請加入新商品以追加)
                </div>
              )}

              <div className="grid grid-cols-4 gap-3">
                {PRODUCTS.filter((p) => p.cat === selectedCategory).map((product) => (
                  <button
                    key={product.id}
                    onClick={() => setSelectedProduct(product)}
                    className="group relative w-full h-32 bg-gray-900 border border-gray-800 rounded-2xl p-3 flex flex-col hover:border-blue-500/50 hover:bg-gray-800 transition-all shadow-lg overflow-hidden"
                  >
                    <div className="w-full flex justify-between items-start mb-2">
                      <span className="text-3xl font-black text-gray-700 group-hover:text-gray-600 transition-colors">
                        {product.code}
                      </span>
                      <span className="text-lg font-bold text-yellow-500">{getPrice(product.price)}</span>
                    </div>

                    <div className="w-full mt-auto">
                      <div className="text-sm font-bold text-gray-100 text-left leading-tight group-hover:text-blue-400 transition-colors mb-0.5 whitespace-nowrap overflow-hidden">
                        {product.name}
                      </div>
                      <div className="text-[10px] text-gray-500 text-left leading-tight font-medium whitespace-nowrap overflow-hidden">
                        {product.en}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 快速加量區 */}
            <div className="h-20 bg-gray-900 border-t border-gray-800 p-3 flex items-center gap-3 shrink-0">
              <div className="flex flex-1 gap-2">
                <button
                  onClick={() => handleQuickAddQuantity(1)}
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-lg border border-gray-700 transition-colors py-3 text-lg"
                >
                  +1
                </button>
                <button
                  onClick={() => handleQuickSetQuantity(2)}
                  className="flex-1 bg-blue-900/30 hover:bg-blue-900/50 text-blue-300 font-bold rounded-lg border border-blue-900/50 transition-colors py-3 text-lg"
                >
                  2
                </button>
                <button
                  onClick={() => handleQuickSetQuantity(3)}
                  className="flex-1 bg-blue-900/30 hover:bg-blue-900/50 text-blue-300 font-bold rounded-lg border border-blue-900/50 transition-colors py-3 text-lg"
                >
                  3
                </button>
                <button
                  onClick={() => handleQuickSetQuantity(4)}
                  className="flex-1 bg-blue-900/30 hover:bg-blue-900/50 text-blue-300 font-bold rounded-lg border border-blue-900/50 transition-colors py-3 text-lg"
                >
                  4
                </button>
                <button
                  onClick={() => handleQuickSetQuantity(5)}
                  className="flex-1 bg-blue-900/30 hover:bg-blue-900/50 text-blue-300 font-bold rounded-lg border border-blue-900/50 transition-colors py-3 text-lg"
                >
                  5
                </button>
                <button
                  onClick={handleOpenQuantityKeyboard}
                  className="w-16 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-lg border border-gray-600 transition-colors flex items-center justify-center"
                >
                  <Keyboard size={24} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT CONTAINER: Shopping Cart (Full Height) */}
      <div className="w-96 bg-gray-900 border-l border-gray-800 flex flex-col shrink-0 shadow-2xl z-30 h-full">
        {/* Cart Header */}
        <div className="p-3 border-b border-gray-800 flex justify-between items-center bg-gray-900">
          <span className="text-gray-400 font-bold text-base">
            購物車 ({cart.reduce((a, b) => a + b.quantity, 0)})
          </span>

          <button
            onClick={handleClearCartClick}
            disabled={cart.length === 0}
            className={`flex items-center gap-1 text-xs transition-colors px-2 py-1 rounded ${
              cart.length === 0
                ? 'text-gray-600 cursor-not-allowed'
                : 'text-red-400 hover:text-red-300 hover:bg-gray-800'
            }`}
          >
            <Trash2 size={16} /> 清空
          </button>
        </div>

        {/* Cart List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-600 opacity-60">
              <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-3">
                <Coffee size={24} />
              </div>
              <p className="font-bold text-sm">尚未點餐</p>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div
                key={item.cartId}
                onClick={(event) => {
                  if (event.target.closest('button')) return;
                  handleCartItemClick(item);
                }}
                className={`p-3 rounded-lg border flex flex-col gap-1 group transition-colors cursor-pointer hover:bg-gray-800 relative ${
                  item.cartId === lastActiveItemId
                    ? 'border-yellow-500 bg-gray-800'
                    : item.isPrinted
                      ? 'bg-gray-800 border-gray-700 opacity-60'
                      : 'bg-gray-800 border-blue-500/30'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <div className="flex items-start gap-2 overflow-hidden">
                    <span className="text-gray-500 text-sm w-5 pt-1 shrink-0">{idx + 1}</span>
                    <div className="flex flex-col overflow-hidden">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-yellow-500 text-base shrink-0">{item.code}</span>
                        <span className="font-bold text-lg text-white truncate">{item.name}</span>
                        {item.isPrinted && <CheckCircle size={14} className="text-gray-500 shrink-0" />}
                      </div>
                      <div className="text-xs text-gray-400 truncate">{item.en}</div>
                    </div>
                  </div>
                  <span className="font-bold text-yellow-500 text-lg ml-2 shrink-0">
                    Rs.{item.unitPrice * item.quantity}
                  </span>
                </div>

                <div className="text-sm text-gray-400 font-medium truncate pl-7">{item.modifiers}</div>

                <div className="flex justify-between items-center mt-2 pl-7">
                  <div
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                      item.source === 'UBER'
                        ? 'bg-[#06C167]/20 text-[#06C167]'
                        : item.source === 'PICKME'
                          ? 'bg-[#F52D56]/20 text-[#F52D56]'
                          : 'bg-blue-500/10 text-blue-400'
                    }`}
                  >
                    {item.source}
                  </div>
                  {!item.isPrinted ? (
                    <div className="flex items-center gap-2 bg-gray-900 rounded p-0.5 border border-gray-700">
                      <button
                        onClick={() => updateQuantity(item.cartId, -1)}
                        className="w-7 h-7 flex items-center justify-center bg-gray-800 hover:bg-gray-700 rounded text-gray-300 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-white font-bold w-6 text-center text-base">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.cartId, 1)}
                        className="w-7 h-7 flex items-center justify-center bg-blue-600 hover:bg-blue-500 rounded text-white transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1">
                      <div className="text-xs text-gray-500 font-bold bg-gray-900 px-2 py-1 rounded">
                        已印 x{item.quantity}
                      </div>
                      <button
                        onClick={() => updateQuantity(item.cartId, -1)}
                        className="w-6 h-6 flex items-center justify-center bg-gray-800 hover:bg-gray-700 rounded text-red-400 border border-red-900/30"
                        title="減少"
                      >
                        <Minus size={12} />
                      </button>
                      <button className="w-6 h-6 flex items-center justify-center bg-gray-800 text-gray-600 rounded border border-gray-700 cursor-not-allowed">
                        <Plus size={12} />
                      </button>
                    </div>
                  )}
                </div>
                {!item.isPrinted && (
                  <div className="absolute right-2 top-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Edit size={16} className="text-blue-400" />
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer Action Area */}
        <div className="p-4 bg-gray-800 border-t border-gray-700">
          <div className="flex justify-between items-end mb-4">
            <span className="text-gray-400 text-sm font-bold">合計 Total</span>
            <div className="text-3xl font-bold text-white leading-none">Rs.{cartTotal}</div>
          </div>
          <button
            onClick={() => setShowCheckoutModal(true)}
            disabled={cart.length === 0}
            className={`w-full py-4 rounded-xl text-lg font-bold flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 ${
              cart.length === 0
                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/50'
            }`}
          >
            結帳 <Printer size={20} />
          </button>
        </div>
      </div>

      {/* Notification Panel */}
      {showNotifications && (
        <div className="absolute top-0 right-0 w-[400px] h-full bg-gray-900 border-l border-gray-700 shadow-2xl z-40 animate-in slide-in-from-right duration-300 flex flex-col">
          <div className="p-4 bg-gray-800 border-b border-gray-700 flex justify-between items-center">
            <h3 className="font-bold text-white text-lg flex items-center gap-2">
              <Bell size={18} className="fill-white" /> 待接訂單 ({pendingOrders.length})
            </h3>
            <button onClick={() => setShowNotifications(false)}>
              <XCircle className="text-gray-400 hover:text-white" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-950">
            {pendingOrders.map((order) => (
              <div
                key={order.id}
                className="bg-gray-800 rounded-xl p-4 border border-gray-700 hover:border-gray-500 transition-colors shadow-lg"
              >
                <div className="flex justify-between items-start mb-3">
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded uppercase ${
                      order.source === 'UBER'
                        ? 'bg-[#06C167]/20 text-[#06C167]'
                        : order.source === 'PICKME'
                          ? 'bg-[#F52D56]/20 text-[#F52D56]'
                          : 'bg-purple-500/20 text-purple-400'
                    }`}
                  >
                    {order.source}
                  </span>
                  <span className="text-gray-500 text-xs font-mono">{order.time}</span>
                </div>

                <div className="flex justify-between items-center mb-2">
                  <div className="font-bold text-white text-lg">{order.id}</div>
                  <div className="font-bold text-yellow-500">Rs.{order.total}</div>
                </div>

                <div className="text-gray-400 text-sm mb-4 bg-gray-900 p-2 rounded border border-gray-800 max-h-40 overflow-y-auto custom-scrollbar">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="mb-2 border-b border-gray-800 pb-2 last:border-0 last:mb-0 last:pb-0"
                    >
                      <div className="flex justify-between text-gray-300 font-bold">
                        <span>{item.name}</span>
                        <span>x{item.quantity}</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-0.5">{item.mods}</div>
                    </div>
                  ))}
                </div>

                {order.source === 'WEB' && order.status === 'UNPAID' && (
                  <div className="flex items-center gap-2 text-red-400 bg-red-900/20 p-2 rounded mb-4 border border-red-900/50 animate-pulse">
                    <AlertCircle size={18} className="shrink-0" />
                    <span className="font-bold text-sm">⚠️ 現場收費 (Pay on Pickup)</span>
                  </div>
                )}
                <div className="flex gap-3">
                  <button
                    onClick={() => handleRejectOrder(order)}
                    className="flex-1 py-2.5 rounded-lg text-sm font-bold text-red-400 border border-red-900/50 hover:bg-red-900/20 transition-colors"
                  >
                    拒單
                  </button>
                  <button
                    onClick={() => handleAcceptOrder(order)}
                    className="flex-[2] py-2.5 bg-green-600 hover:bg-green-500 text-white rounded-lg text-sm font-bold shadow flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={16} /> 接單列印
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODALS */}
      {(selectedProduct || editingCartItem) && (
        <ModifierModal
          product={selectedProduct || editingCartItem}
          editingItem={editingCartItem}
          onClose={() => {
            setSelectedProduct(null);
            setEditingCartItem(null);
          }}
        />
      )}
      {showCheckoutModal && (
        <CheckoutModal
          total={cartTotal}
          onClose={() => setShowCheckoutModal(false)}
          onConfirm={finalizeCheckout}
        />
      )}
      {showHistoryModal && <HistoryModal />}
      {showHeldModal && <HeldModal />}
      {showPinModal && <PinModal />}
      {showCloseShiftModal && <CloseShiftModal />}
      {showSuspendModal && <SuspendModal />}
      {showClearCartModal && <ClearCartModal />}
      {showQuantityModal && (
        <QuantityModal
          onClose={() => setShowQuantityModal(false)}
          onConfirm={handleQuickSetQuantity}
        />
      )}

      {/* 系統提示視窗 */}
      <SystemModal />
    </div>
  );
}
