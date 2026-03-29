import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, WishlistItem, User, Order, Coupon } from '../types';
import { mockProducts } from '../data/mockData';
import { toast } from 'sonner';

interface AppContextType {
  // Theme
  darkMode: boolean;
  toggleDarkMode: () => void;
  
  // Products
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  
  // Wishlist
  wishlist: WishlistItem[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  
  // Auth
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  
  // Orders
  orders: Order[];
  createOrder: (order: Omit<Order, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => void;
  
  // Coupons
  applyCoupon: (code: string) => number | null;
  
  // Loading
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // Theme state
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  // Products state
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : mockProducts;
  });

  // Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Wishlist state
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Auth state
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  // Orders state
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Loading state
  const [loading, setLoading] = useState(false);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  // Theme functions
  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Product functions
  const addProduct = (product: Product) => {
    setProducts([...products, product]);
    toast.success('Product added successfully!');
  };

  const updateProduct = (id: string, updatedProduct: Partial<Product>) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updatedProduct } : p));
    toast.success('Product updated successfully!');
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
    toast.success('Product deleted successfully!');
  };

  // Cart functions
  const addToCart = (product: Product, quantity: number = 1) => {
    const existingItem = cart.find(item => item.product.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
      toast.success(`Updated ${product.name} quantity in cart!`);
    } else {
      setCart([...cart, { product, quantity }]);
      toast.success(`${product.name} added to cart!`);
    }
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.product.id !== productId));
    toast.success('Item removed from cart!');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCart(cart.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  // Wishlist functions
  const addToWishlist = (product: Product) => {
    if (!isInWishlist(product.id)) {
      setWishlist([...wishlist, { product, addedAt: new Date().toISOString() }]);
      toast.success(`${product.name} added to wishlist!`);
    } else {
      toast.info('Product already in wishlist!');
    }
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist(wishlist.filter(item => item.product.id !== productId));
    toast.success('Item removed from wishlist!');
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(item => item.product.id === productId);
  };

  // Auth functions
  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock authentication - check for admin credentials
    if (email.toLowerCase() === 'admin@shop.com' && password === 'admin123') {
      const adminUser: User = {
        id: '1',
        email: 'admin@shop.com',
        name: 'Admin User',
        role: 'admin'
      };
      setUser(adminUser);
      toast.success('Welcome back, Admin!');
      setLoading(false);
      return true;
    } else if (email && password) {
      const newUser: User = {
        id: Date.now().toString(),
        email,
        name: email.split('@')[0],
        role: 'user'
      };
      setUser(newUser);
      toast.success('Login successful!');
      setLoading(false);
      return true;
    }
    
    setLoading(false);
    toast.error('Invalid credentials!');
    return false;
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (name && email && password) {
      const newUser: User = {
        id: Date.now().toString(),
        email,
        name,
        role: 'user'
      };
      setUser(newUser);
      toast.success('Registration successful!');
      setLoading(false);
      return true;
    }
    
    setLoading(false);
    toast.error('Registration failed!');
    return false;
  };

  const logout = () => {
    setUser(null);
    toast.success('Logged out successfully!');
  };

  // Order functions
  const createOrder = (orderData: Omit<Order, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      userId: user?.id || 'guest',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setOrders([...orders, newOrder]);
    clearCart();
    toast.success('Order placed successfully!');
  };

  // Coupon functions
  const applyCoupon = (code: string): number | null => {
    const coupons: Coupon[] = [
      { code: 'SAVE10', discount: 10, type: 'percentage', expiryDate: '2027-12-31' },
      { code: 'SAVE20', discount: 20, type: 'percentage', expiryDate: '2027-12-31', minPurchase: 100 },
      { code: 'FLAT50', discount: 50, type: 'fixed', expiryDate: '2027-12-31' }
    ];

    const coupon = coupons.find(c => c.code === code);
    
    if (!coupon) {
      toast.error('Invalid coupon code!');
      return null;
    }

    if (coupon.minPurchase && cartTotal < coupon.minPurchase) {
      toast.error(`Minimum purchase of $${coupon.minPurchase} required!`);
      return null;
    }

    const discount = coupon.type === 'percentage' 
      ? (cartTotal * coupon.discount) / 100 
      : coupon.discount;
    
    toast.success(`Coupon applied! You saved $${discount.toFixed(2)}!`);
    return discount;
  };

  const value: AppContextType = {
    darkMode,
    toggleDarkMode,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartTotal,
    cartCount,
    wishlist,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    user,
    login,
    register,
    logout,
    orders,
    createOrder,
    applyCoupon,
    loading,
    setLoading
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
