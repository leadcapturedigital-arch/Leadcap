import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { JuiceProduct, SizeOption } from '../data/menu';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  product: JuiceProduct | null;
  onClose: () => void;
  onAddToBag: (product: JuiceProduct, size: SizeOption, quantity: number) => void;
}

export function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  const [sizeIdx, setSizeIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSizeIdx(0);
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const selectedSize = product.sizes[sizeIdx] ?? product.sizes[0];
  const lineTotal = selectedSize.price * quantity;

  function handleConfirm() {
    if (!product) return;
    onAddToBag(product, selectedSize, quantity);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C241E]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAF9F6] rounded-xl border border-[#DEDBD2] shadow-lg overflow-hidden grid grid-cols-1 sm:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:col-span-5 bg-[#EFECE5] min-h-[220px]">
          <SafeImage
            src={product.image}
            alt={product.name}
            fallbackLabel={product.name}
            fallbackColor={product.accentHex}
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#555E57] mb-1">
                  {product.category} · {product.farmOrigin}
                </p>
                <h3
                  id="product-modal-title"
                  className="font-display text-2xl font-semibold text-[#1C241E]"
                >
                  {product.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#555E57] hover:text-[#1C241E] hover:bg-[#EFECE5] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm text-[#4E5750] leading-relaxed mb-4">
              {product.description}
            </p>

            <p className="text-xs text-[#1C241E] mb-5">
              <span className="font-semibold">Ingredients: </span>
              <span className="text-[#4E5750]">{product.ingredients}</span>
            </p>

            <div className="grid grid-cols-3 gap-3 py-3 border-y border-[#E5E2DA] mb-5 text-xs">
              <div>
                <span className="block text-[#555E57] mb-0.5">Calories</span>
                <span className="font-semibold text-[#1C241E] tabular-nums">
                  {product.calories} kcal
                </span>
              </div>
              <div>
                <span className="block text-[#555E57] mb-0.5">Natural Sugar</span>
                <span className="font-semibold text-[#1C241E] tabular-nums">
                  {product.sugarGrams} g
                </span>
              </div>
              <div>
                <span className="block text-[#555E57] mb-0.5">Highlight</span>
                <span className="font-semibold text-[#1C241E] truncate block">
                  {product.vitaminHighlight}
                </span>
              </div>
            </div>

            {product.sizes.length > 1 && (
              <div className="mb-5">
                <p className="text-xs uppercase tracking-wider text-[#555E57] mb-2">
                  Select Size
                </p>
                <div className="inline-flex items-center gap-1 p-1 bg-[#EFECE5] rounded-lg">
                  {product.sizes.map((size, idx) => {
                    const active = idx === sizeIdx;
                    return (
                      <button
                        key={size.label}
                        type="button"
                        onClick={() => setSizeIdx(idx)}
                        className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                          active
                            ? 'bg-white text-[#1C241E] shadow-xs'
                            : 'text-[#4E5750] hover:text-[#1C241E]'
                        }`}
                      >
                        {size.label} ({size.volume}) · ${size.price.toFixed(2)}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <div className="inline-flex items-center border border-[#DEDBD2] bg-white rounded-lg">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="min-w-[40px] min-h-[42px] flex items-center justify-center text-[#1C241E] hover:bg-[#EFECE5] rounded-l-lg transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span className="w-8 text-center text-sm font-semibold tabular-nums text-[#1C241E]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(24, q + 1))}
                aria-label="Increase quantity"
                className="min-w-[40px] min-h-[42px] flex items-center justify-center text-[#1C241E] hover:bg-[#EFECE5] rounded-r-lg transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleConfirm}
              className="flex-1 min-h-[42px] px-5 py-2.5 text-sm font-semibold text-white bg-[#1F4D36] hover:bg-[#163827] rounded-lg transition-colors whitespace-nowrap cursor-pointer tabular-nums"
            >
              Add to Bag — ${lineTotal.toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
