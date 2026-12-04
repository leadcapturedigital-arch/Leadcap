import { useEffect, useState } from 'react';
import { BagDrawer, BagItem } from './components/BagDrawer';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { SeasonalAndCraft } from './components/SeasonalAndCraft';
import { VisitFooter } from './components/VisitFooter';
import { JuiceProduct, SizeOption } from './data/menu';

const STORAGE_KEY = 'orchard_press_bag_v1';

export default function App() {
  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BagItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<JuiceProduct | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  function handleAddToBag(product: JuiceProduct, size: SizeOption, quantity = 1) {
    const key = `${product.id}-${size.label}`;
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { key, product, size, quantity }];
    });
  }

  function handleUpdateQuantity(key: string, delta: number) {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveItem(key: string) {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  }

  function handleClearBag() {
    setBagItems([]);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C241E]">
      <Navbar bagCount={totalBagCount} onOpenBag={() => setIsBagOpen(true)} />

      <main className="flex-1">
        <Hero />
        <MenuSection
          onAddToBag={(product, size) => handleAddToBag(product, size, 1)}
          onSelectProduct={setSelectedProduct}
        />
        <SeasonalAndCraft
          onAddToBag={(product, size) => handleAddToBag(product, size, 1)}
          onSelectProduct={setSelectedProduct}
        />
      </main>

      <VisitFooter />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />
    </div>
  );
}
