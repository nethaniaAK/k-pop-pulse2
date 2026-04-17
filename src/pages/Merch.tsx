import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Search, Heart, ShoppingCart } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { getAllProducts, getProductsByCategory } from '@/data';
import { useFanMode } from '@/context/FanModeContext';

const Merch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'lightstick' | 'apparel' | 'accessories' | 'album'>('all');
  const { themeColor, addBadge } = useFanMode();

  const products = selectedCategory === 'all' 
    ? getAllProducts() 
    : getProductsByCategory(selectedCategory);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = [
    { id: 'all', label: 'Tous' },
    { id: 'lightstick', label: 'Lightsticks' },
    { id: 'apparel', label: 'Vêtements' },
    { id: 'accessories', label: 'Accessoires' },
    { id: 'album', label: 'Albums' },
  ];

  const handleAddToCart = () => {
    addBadge({
      id: 'shopper',
      name: 'Shopper',
      description: 'Tu as ajouté un produit à ton panier !',
      icon: 'ShoppingCart',
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-accent tracking-widest text-neon-gold uppercase">
            Boutique
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mt-2">
            Merch <span style={{ color: themeColor }}>Officiel</span>
          </h1>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto">
            Découvre la collection officielle de produits dérivés de tes groupes favoris.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <Input
              type="text"
              placeholder="Rechercher un produit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-6 rounded-full bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-white/30"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(cat.id as typeof selectedCategory)}
                className={`rounded-full px-6 whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'text-dark-bg'
                    : 'border-white/20 text-white hover:bg-white/10'
                }`}
                style={selectedCategory === cat.id ? { backgroundColor: themeColor } : {}}
              >
                {cat.label}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="neon-card group overflow-hidden hover:scale-[1.02] transition-transform duration-300"
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden bg-white/5">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3 px-2 py-1 rounded-full bg-dark-bg/80 backdrop-blur-sm text-xs text-white/70">
                  {product.category === 'lightstick' ? 'Lightstick' :
                   product.category === 'apparel' ? 'Vêtement' :
                   product.category === 'accessories' ? 'Accessoire' : 'Album'}
                </div>

                {/* Quick Actions */}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-8 h-8 rounded-full bg-dark-bg/80 backdrop-blur-sm flex items-center justify-center text-white/70 hover:text-neon-pink transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-sm font-medium text-white/70 mb-1 line-clamp-1">
                  {product.name.split(' - ')[0]}
                </h3>
                <p className="text-lg font-display font-bold text-white mb-3 line-clamp-1">
                  {product.name.includes(' - ') ? product.name.split(' - ')[1] : product.name}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold" style={{ color: themeColor }}>
                    ${product.price.toFixed(2)}
                  </span>
                  
                  <Button
                    size="sm"
                    onClick={handleAddToCart}
                    className="rounded-full px-4"
                    style={{ backgroundColor: themeColor, color: '#0B0B10' }}
                  >
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    Ajouter
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <ShoppingBag className="w-16 h-16 mx-auto text-white/20 mb-4" />
            <h3 className="text-xl font-display font-bold text-white mb-2">
              Aucun produit trouvé
            </h3>
            <p className="text-white/60">
              Essaie une autre recherche ou change de catégorie
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Merch;
