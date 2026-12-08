/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingBag, Search, Star, X, Check, ArrowRight, ShieldCheck, Truck, RotateCcw, Menu } from 'lucide-react';

interface Product {
  id: string;
  title: string;
  category: 'Nature' | 'City' | 'Abstract';
  price: number;
  rating: number;
  badge?: 'Best seller' | 'New' | 'Sale';
  image: string;
  description: string;
}

interface CartItem {
  product: Product;
  size: string;
  frame: string;
  quantity: number;
}

const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Misty Pine Forest',
    category: 'Nature',
    price: 32.0,
    rating: 4.8,
    badge: 'Best seller',
    image: '/assets/aistudio/aif_2_60a693e1.jpeg',
    description: 'A serene morning captured through the mountain pine tunnel in the Pacific Northwest, printed on 310gsm archival cotton rag.'
  },
  {
    id: '2',
    title: 'Night Over the City',
    category: 'City',
    price: 38.0,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&q=80&w=800',
    description: 'Vibrant neon cherry blossoms framing the metropolitan skyline at dusk.'
  },
  {
    id: '3',
    title: 'Desert Lines',
    category: 'Abstract',
    price: 29.0,
    rating: 4.7,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=800',
    description: 'Warm earthen tones and minimal geometric dunes under golden daylight.'
  },
  {
    id: '4',
    title: 'Quiet Lake Morning',
    category: 'Nature',
    price: 34.0,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800',
    description: 'Glassy still waters reflecting pristine alpine wilderness in monochromatic silver.'
  },
  {
    id: '5',
    title: 'Old Town Streets',
    category: 'City',
    price: 36.0,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=800',
    description: 'Historic European cobblestone alleyways glowing under late afternoon sun.'
  },
  {
    id: '6',
    title: 'Ethereal Dunes',
    category: 'Abstract',
    price: 42.0,
    rating: 4.9,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&q=80&w=800',
    description: 'Minimalist wave study exploring texture and light falloff on matte paper.'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'All' | 'Nature' | 'City' | 'Abstract'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState('16x20" ($32)');
  const [selectedFrame, setSelectedFrame] = useState('Unframed');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAddToCart = (product: Product, size = '16x20"', frame = 'Unframed') => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id && item.size === size && item.frame === frame);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { product, size, frame, quantity: 1 }];
    });
    showNotification(`Added "${product.title}" to cart`);
  };

  const updateQuantity = (index: number, delta: number) => {
    setCart(prev => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index].quantity = newQty;
      }
      return updated;
    });
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesTab = activeTab === 'All' || p.category === activeTab;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1c1917] flex flex-col font-sans selection:bg-[#c84b1f] selection:text-white">
      
      {/* Top Notification Announcement Bar */}
      <div className="bg-[#1c1917] text-[#f5f2eb] text-xs font-medium py-2 px-4 text-center tracking-wide">
        Free shipping on orders over $50 · 30-day returns
      </div>

      {/* Floating Notification Toast */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1c1917] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-stone-800 animate-fade-in">
          <Check className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium">{notification}</span>
        </div>
      )}

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#faf8f5]/90 backdrop-blur-md border-b border-stone-200/80 px-6 lg:px-16 py-4 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <a href="#" className="text-2xl font-serif font-bold tracking-tight text-stone-900">
            Framewell
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
            <a href="#shop" className="hover:text-stone-900 transition-colors">Shop</a>
            <a href="#why-us" className="hover:text-stone-900 transition-colors">Why us</a>
            <a href="#contact" className="hover:text-stone-900 transition-colors">Contact</a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search prints..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#f2efe9] text-stone-800 text-sm rounded-full pl-10 pr-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-stone-400 transition-all placeholder:text-stone-400"
            />
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-stone-300 hover:border-stone-400 transition-all bg-white/60 shadow-sm"
          >
            <span className="text-sm font-medium">Cart</span>
            <span className="w-6 h-6 rounded-full bg-[#c84b1f] text-white text-xs font-bold flex items-center justify-center">
              {totalCartItems}
            </span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-stone-700 hover:text-stone-900"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#faf8f5] border-b border-stone-200 px-6 py-4 space-y-3">
          <div className="relative w-full mb-3">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search prints..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#f2efe9] text-stone-800 text-sm rounded-full pl-10 pr-4 py-2.5 focus:outline-none"
            />
          </div>
          <a href="#shop" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-800 font-medium">Shop</a>
          <a href="#why-us" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-800 font-medium">Why us</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-stone-800 font-medium">Contact</a>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* Hero Section (Matching Screenshot 1) */}
        <section className="px-6 lg:px-16 py-12 lg:py-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal tracking-tight text-stone-900 leading-[1.15]">
              Bring the outdoors <span className="italic">inside.</span>
            </h1>
            <p className="text-lg text-stone-600 max-w-lg leading-relaxed font-normal">
              Museum-quality photo prints, printed on thick matte paper and shipped ready to frame.
            </p>
            <div>
              <a
                href="#shop"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#c84b1f] hover:bg-[#b03f17] text-white font-medium text-sm transition-all shadow-md hover:shadow-lg active:scale-95"
              >
                Shop the collection
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-stone-200 group">
              <img
                src="/public/assets/aistudio/aif_landing_page_b8c132e5.jpeg"
                alt="Framewell fresh vegetables and nature print on cutting board"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  // Fallback if local asset isn't resolved in some dev setups
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </section>

        {/* Best Sellers Section (Matching Screenshot 2) */}
        <section id="shop" className="px-6 lg:px-16 py-16 max-w-7xl mx-auto border-t border-stone-200/60">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-serif font-normal text-stone-900">
                Best sellers
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
              {(['All', 'Nature', 'City', 'Abstract'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    activeTab === tab
                      ? 'bg-[#1c1917] text-white shadow-sm'
                      : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden border border-stone-200/80 hover:border-stone-300 transition-all flex flex-col shadow-sm hover:shadow-md cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                  {product.badge && (
                    <span className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur-sm text-stone-900 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
                      {product.badge}
                    </span>
                  )}
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-4 flex flex-col flex-1 justify-between space-y-3">
                  <div>
                    <h3 className="font-serif text-stone-900 text-base font-medium group-hover:text-[#c84b1f] transition-colors">
                      {product.title}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-stone-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{product.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                    <span className="font-semibold text-stone-900 text-sm">
                      ${product.price.toFixed(2)}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(product);
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-[#c84b1f] hover:bg-[#b03f17] text-white text-xs font-medium transition-colors shadow-sm"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20 text-stone-500">
              No prints found matching your search.
            </div>
          )}
        </section>

        {/* Perks Section (Matching Screenshot 3 top part) */}
        <section id="why-us" className="bg-white border-y border-stone-200/60 py-16 my-12">
          <div className="max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#faf8f5] flex items-center justify-center text-stone-800 mb-1">
                <Truck className="w-6 h-6 text-[#c84b1f]" />
              </div>
              <h3 className="font-serif text-lg font-medium text-stone-900">Free shipping</h3>
              <p className="text-sm text-stone-600">On every order over $50.</p>
            </div>

            <div className="flex flex-col items-center md:items-start space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#faf8f5] flex items-center justify-center text-stone-800 mb-1">
                <ShieldCheck className="w-6 h-6 text-[#c84b1f]" />
              </div>
              <h3 className="font-serif text-lg font-medium text-stone-900">Archival paper</h3>
              <p className="text-sm text-stone-600">Colours that last 100+ years.</p>
            </div>

            <div className="flex flex-col items-center md:items-start space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#faf8f5] flex items-center justify-center text-stone-800 mb-1">
                <RotateCcw className="w-6 h-6 text-[#c84b1f]" />
              </div>
              <h3 className="font-serif text-lg font-medium text-stone-900">Easy returns</h3>
              <p className="text-sm text-stone-600">Not in love? Send it back in 30 days.</p>
            </div>
          </div>
        </section>

        {/* Newsletter Section (Matching Screenshot 3 bottom part) */}
        <section className="px-6 lg:px-16 py-16 max-w-4xl mx-auto text-center space-y-6">
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-stone-900">
              Get 10% off your first order
            </h2>
            <p className="text-stone-600 text-sm sm:text-base">
              Join our list for new drops and member-only deals.
            </p>
          </div>

          {newsletterSubscribed ? (
            <div className="bg-emerald-50 text-emerald-800 p-4 rounded-2xl max-w-md mx-auto text-sm font-medium border border-emerald-200">
              Thank you for subscribing! Check your inbox for your 10% off code.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (newsletterEmail) {
                  setNewsletterSubscribed(true);
                  showNotification("Successfully subscribed!");
                }
              }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 bg-white text-stone-900 text-sm rounded-full px-5 py-3 border border-stone-300 focus:outline-none focus:ring-1 focus:ring-stone-400 shadow-sm"
              />
              <button
                type="submit"
                className="px-7 py-3 rounded-full bg-[#c84b1f] hover:bg-[#b03f17] text-white font-medium text-sm transition-all shadow-md active:scale-95 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-[#1c1917] text-stone-400 py-12 px-6 lg:px-16 text-xs mt-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-white font-serif text-lg font-bold tracking-tight">
            Framewell
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Shipping & Returns</a>
            <a href="#" className="hover:text-white transition-colors">Contact Us</a>
          </div>
          <div>
            © {new Date().getFullYear()} Framewell Inc. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Cart Slide-Over Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity" onClick={() => setIsCartOpen(false)} />
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-[#faf8f5] shadow-2xl flex flex-col">
              <div className="p-6 border-b border-stone-200 flex items-center justify-between bg-white">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-stone-800" />
                  <h2 className="font-serif text-lg font-medium text-stone-900">Your Cart ({totalCartItems})</h2>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-2 text-stone-500 hover:text-stone-900">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-20 text-stone-500 space-y-3">
                    <ShoppingBag className="w-12 h-12 mx-auto text-stone-300" />
                    <p className="text-sm font-medium">Your cart is empty</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="px-5 py-2 rounded-full bg-[#1c1917] text-white text-xs font-medium"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <div key={idx} className="flex gap-4 bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
                      <img src={item.product.image} alt={item.product.title} className="w-20 h-20 object-cover rounded-xl" />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-serif text-sm font-medium text-stone-900">{item.product.title}</h4>
                          <p className="text-xs text-stone-500 mt-0.5">{item.size} · {item.frame}</p>
                          <p className="text-xs font-semibold text-stone-900 mt-1">${item.product.price.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2 border border-stone-200 rounded-lg px-2 py-1 text-xs">
                            <button onClick={() => updateQuantity(idx, -1)} className="text-stone-500 hover:text-stone-900 px-1">-</button>
                            <span className="font-medium text-stone-800">{item.quantity}</span>
                            <button onClick={() => updateQuantity(idx, 1)} className="text-stone-500 hover:text-stone-900 px-1">+</button>
                          </div>
                          <button
                            onClick={() => updateQuantity(idx, -item.quantity)}
                            className="text-xs text-red-500 hover:text-red-700 font-medium"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 bg-white border-t border-stone-200 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-stone-600">Subtotal</span>
                    <span className="font-semibold text-stone-900 text-base">${cartSubtotal.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-stone-500">Shipping & taxes calculated at checkout.</p>
                  <button
                    onClick={() => {
                      alert(`Proceeding to checkout with total $${cartSubtotal.toFixed(2)}`);
                      setCart([]);
                      setIsCartOpen(false);
                    }}
                    className="w-full py-3.5 rounded-full bg-[#c84b1f] hover:bg-[#b03f17] text-white font-medium text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
                  >
                    <span>Checkout Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setSelectedProduct(null)} />
          <div className="relative bg-[#faf8f5] rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-stone-200 z-10 grid grid-cols-1 md:grid-cols-2">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-stone-700 shadow-md"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-stone-100 aspect-square">
              <img src={selectedProduct.image} alt={selectedProduct.title} className="w-full h-full object-cover" />
            </div>

            <div className="p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                {selectedProduct.badge && (
                  <span className="inline-block bg-stone-200/80 text-stone-800 text-xs font-semibold px-2.5 py-1 rounded-full">
                    {selectedProduct.badge}
                  </span>
                )}
                <h2 className="font-serif text-2xl font-normal text-stone-900">{selectedProduct.title}</h2>
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{selectedProduct.rating.toFixed(1)} rating</span>
                </div>
                <p className="text-stone-600 text-sm leading-relaxed">{selectedProduct.description}</p>
                <div className="text-xl font-semibold text-stone-900 pt-2">
                  ${selectedProduct.price.toFixed(2)}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">Select Size</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['8x10"', '16x20"', '24x36"'].map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                          selectedSize === size
                            ? 'bg-[#1c1917] text-white border-[#1c1917]'
                            : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">Framing Option</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Unframed', 'Natural Oak', 'Matte Black', 'White'].map(frame => (
                      <button
                        key={frame}
                        onClick={() => setSelectedFrame(frame)}
                        className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                          selectedFrame === frame
                            ? 'bg-[#1c1917] text-white border-[#1c1917]'
                            : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        {frame}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    handleAddToCart(selectedProduct, selectedSize, selectedFrame);
                    setSelectedProduct(null);
                  }}
                  className="w-full py-3.5 rounded-full bg-[#c84b1f] hover:bg-[#b03f17] text-white font-medium text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 mt-4"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to cart — ${selectedProduct.price.toFixed(2)}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
