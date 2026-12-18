import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      // Cart State
      cart: [],
      isCartOpen: false,
      promoCode: '',

      // Wishlist State
      wishlist: [],
      isWishlistOpen: false,

      // UI Overlays
      isSearchOpen: false,
      isMobileMenuOpen: false,
      isChatbotOpen: false,

      // Recently Viewed
      recentlyViewed: [],

      // Cart Actions
      openCart: () => set({ isCartOpen: true, isWishlistOpen: false, isSearchOpen: false }),
      closeCart: () => set({ isCartOpen: false }),
      toggleCart: () => set((s) => ({ isCartOpen: !s.isCartOpen })),

      addToCart: (item, quantity = 1, variant = null, openDrawer = true) => {
        set((state) => {
          const key = variant ? `${item.id}::${variant}` : item.id;
          const existingIndex = state.cart.findIndex((entry) => entry.key === key);

          let nextCart;
          if (existingIndex >= 0) {
            nextCart = state.cart.map((entry, idx) =>
              idx === existingIndex
                ? { ...entry, quantity: Math.min(entry.quantity + quantity, 20) }
                : entry
            );
          } else {
            nextCart = [
              ...state.cart,
              {
                key,
                id: item.id,
                slug: item.slug,
                name: item.name,
                categoryName: item.categoryName || (item.isGiftSet ? 'Gift Sets' : 'Accessories'),
                price: item.price,
                originalPrice: item.originalPrice || null,
                image: item.image,
                variant: variant || null,
                isGiftSet: Boolean(item.isGiftSet),
                quantity: Math.min(Math.max(1, quantity), 20),
              },
            ];
          }

          return {
            cart: nextCart,
            isCartOpen: openDrawer ? true : state.isCartOpen,
          };
        });
      },

      updateQuantity: (key, quantity) => {
        set((state) => {
          if (quantity <= 0) {
            return { cart: state.cart.filter((item) => item.key !== key) };
          }
          return {
            cart: state.cart.map((item) =>
              item.key === key ? { ...item, quantity: Math.min(quantity, 20) } : item
            ),
          };
        });
      },

      removeFromCart: (key) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.key !== key),
        }));
      },

      clearCart: () => set({ cart: [], promoCode: '' }),

      setPromoCode: (code) => set({ promoCode: code }),

      getCartCount: () => get().cart.reduce((sum, item) => sum + item.quantity, 0),
      getCartSubtotal: () => get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0),

      // Wishlist Actions
      openWishlist: () => set({ isWishlistOpen: true, isCartOpen: false, isSearchOpen: false }),
      closeWishlist: () => set({ isWishlistOpen: false }),
      toggleWishlist: (product) => {
        let added = false;
        set((state) => {
          const exists = state.wishlist.some((item) => item.id === product.id);
          if (exists) {
            added = false;
            return { wishlist: state.wishlist.filter((item) => item.id !== product.id) };
          }
          added = true;
          return {
            wishlist: [
              ...state.wishlist,
              {
                id: product.id,
                slug: product.slug,
                name: product.name,
                categoryName: product.categoryName,
                price: product.price,
                originalPrice: product.originalPrice || null,
                image: product.image,
                availability: product.availability || 'In Stock',
                isGiftSet: Boolean(product.isGiftSet),
              },
            ],
          };
        });
        return added;
      },
      isInWishlist: (id) => get().wishlist.some((item) => item.id === id),

      // UI Overlays
      openSearch: () => set({ isSearchOpen: true, isCartOpen: false, isWishlistOpen: false }),
      closeSearch: () => set({ isSearchOpen: false }),
      openMobileMenu: () => set({ isMobileMenuOpen: true }),
      closeMobileMenu: () => set({ isMobileMenuOpen: false }),
      toggleChatbot: () => set((s) => ({ isChatbotOpen: !s.isChatbotOpen })),
      closeChatbot: () => set({ isChatbotOpen: false }),

      // Recently Viewed
      addRecentlyViewed: (slug) => {
        set((state) => {
          const filtered = state.recentlyViewed.filter((item) => item !== slug);
          return { recentlyViewed: [slug, ...filtered].slice(0, 6) };
        });
      },
    }),
    {
      name: 'velmont-storefront-v1',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        recentlyViewed: state.recentlyViewed,
        promoCode: state.promoCode,
      }),
    }
  )
);
