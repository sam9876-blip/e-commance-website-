import { Link } from 'react-router';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { motion } from 'motion/react';

export function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart } = useApp();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <Heart className="w-24 h-24 mx-auto mb-6 text-gray-400" />
          <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Your wishlist is empty</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Save items you love for later!
          </p>
          <Link to="/products">
            <Button size="lg">Browse Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">My Wishlist</h1>
          <p className="text-gray-600 dark:text-gray-400">{wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((item, index) => (
            <motion.div
              key={item.product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden group"
            >
              <Link to={`/products/${item.product.id}`} className="block">
                <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <motion.img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  />
                  {item.product.originalPrice && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                      {Math.round(((item.product.originalPrice - item.product.price) / item.product.originalPrice) * 100)}% OFF
                    </span>
                  )}
                </div>
              </Link>

              <div className="p-4">
                <Link to={`/products/${item.product.id}`}>
                  <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 line-clamp-2">
                    {item.product.name}
                  </h3>
                </Link>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{item.product.category}</p>

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${item.product.price.toFixed(2)}
                  </span>
                  {item.product.originalPrice && (
                    <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                      ${item.product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => addToCart(item.product)}
                    disabled={!item.product.inStock}
                    className="flex-1"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    {item.product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                  <Button
                    onClick={() => removeFromWishlist(item.product.id)}
                    variant="outline"
                    size="icon"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
