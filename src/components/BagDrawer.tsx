import { FormEvent, useEffect, useState } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { JuiceProduct, SizeOption } from '../data/menu';

export interface BagItem {
  key: string;
  product: JuiceProduct;
  size: SizeOption;
  quantity: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

type FulfillmentMode = 'pickup' | 'delivery';

const PICKUP_WINDOWS = ['ASAP (15 mins)', 'Today · 12:30 PM', 'Today · 4:00 PM'];

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('pickup');
  const [pickupWindow, setPickupWindow] = useState(PICKUP_WINDOWS[0]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    total: number;
    mode: FulfillmentMode;
    timing: string;
    name: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.size.price * item.quantity,
    0
  );
  const deliveryFee =
    fulfillment === 'delivery' && subtotal > 0 && subtotal < 35 ? 4.5 : 0;
  const total = subtotal + deliveryFee;
  const remainingForFreeDelivery = Math.max(0, 35 - subtotal);

  function handlePlaceOrder(e: FormEvent) {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('Please enter your name and phone number.');
      return;
    }
    if (fulfillment === 'delivery' && !deliveryAddress.trim()) {
      setFormError('Please enter a local Hyderabad delivery address.');
      return;
    }

    setFormError('');
    const orderNum = `OP-${Math.floor(1040 + Math.random() * 900)}`;
    setConfirmedOrder({
      orderNumber: orderNum,
      total,
      mode: fulfillment,
      timing: fulfillment === 'pickup' ? pickupWindow : 'Today within 45 mins',
      name: customerName.trim(),
    });
    onClearBag();
  }

  function handleCloseAndReset() {
    setConfirmedOrder(null);
    setFormError('');
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C241E]/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Order bag"
      onClick={handleCloseAndReset}
    >
      <div
        className="w-full max-w-md bg-[#FAF9F6] h-full flex flex-col border-l border-[#DEDBD2] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 h-16 border-b border-[#E5E2DA] flex items-center justify-between bg-white shrink-0">
          <h2 className="font-display text-xl font-semibold text-[#1C241E]">
            Your Order Bag
          </h2>
          <button
            type="button"
            onClick={handleCloseAndReset}
            aria-label="Close bag"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#555E57] hover:text-[#1C241E] hover:bg-[#EFECE5] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmedOrder ? (
            <div className="bg-white border border-[#E5E2DA] rounded-xl p-6 text-left">
              <div className="w-10 h-10 rounded-full bg-[#1F4D36] text-white flex items-center justify-center mb-4">
                <Check className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs uppercase tracking-wider text-[#555E57] mb-1">
                Order #{confirmedOrder.orderNumber} Confirmed
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#1C241E] mb-2">
                Thank you, {confirmedOrder.name}.
              </h3>
              <p className="text-sm text-[#4E5750] leading-relaxed mb-5">
                {confirmedOrder.mode === 'pickup'
                  ? `We are chilling your bottles at our Ameenpur, Hyderabad shop for pickup (${confirmedOrder.timing}).`
                  : `Our courier will deliver your order (${confirmedOrder.timing}).`}
              </p>

              <div className="pt-4 border-t border-[#EEECE6] flex items-center justify-between text-sm mb-6">
                <span className="text-[#555E57]">Total Paid at Counter / COD</span>
                <span className="font-semibold text-[#1C241E] tabular-nums">
                  ${confirmedOrder.total.toFixed(2)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCloseAndReset}
                className="w-full min-h-[42px] px-4 py-2.5 text-sm font-semibold text-white bg-[#1F4D36] hover:bg-[#163827] rounded-lg transition-colors cursor-pointer"
              >
                Back to Menu
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-xl font-medium text-[#1C241E] mb-2">
                Your bag is empty
              </p>
              <p className="text-sm text-[#555E57] mb-6 max-w-[30ch] mx-auto">
                Add cold-pressed bottles or wellness shots from today&apos;s menu to place a pickup or local delivery order.
              </p>
              <button
                type="button"
                onClick={handleCloseAndReset}
                className="min-h-[40px] px-5 py-2 text-xs font-semibold text-[#1F4D36] border border-[#1F4D36] rounded-lg hover:bg-[#1F4D36] hover:text-white transition-colors cursor-pointer"
              >
                Browse Juices
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-[#E5E2DA] bg-white border border-[#E5E2DA] rounded-xl px-4">
                {items.map((item) => (
                  <li key={item.key} className="py-4 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-display text-base font-semibold text-[#1C241E]">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-[#555E57] tabular-nums mb-2.5">
                        {item.size.label} · ${item.size.price.toFixed(2)} each
                      </p>

                      <div className="inline-flex items-center border border-[#DEDBD2] rounded-md bg-[#FAF9F6]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label={`Decrease ${item.product.name} quantity`}
                          className="min-w-[32px] min-h-[32px] flex items-center justify-center text-[#1C241E] hover:bg-[#EFECE5] rounded-l-md cursor-pointer"
                        >
                          <Minus className="w-3 h-3" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label={`Increase ${item.product.name} quantity`}
                          className="min-w-[32px] min-h-[32px] flex items-center justify-center text-[#1C241E] hover:bg-[#EFECE5] rounded-r-md cursor-pointer"
                        >
                          <Plus className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3 shrink-0">
                      <span className="text-sm font-semibold text-[#1C241E] tabular-nums">
                        ${(item.size.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#78807A] hover:text-[#9E2A2B] transition-colors p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <form onSubmit={handlePlaceOrder} className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#555E57] mb-2">
                    Fulfillment
                  </p>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-[#EFECE5] rounded-lg">
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`min-h-[38px] text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        fulfillment === 'pickup'
                          ? 'bg-white text-[#1C241E] shadow-xs'
                          : 'text-[#4E5750] hover:text-[#1C241E]'
                      }`}
                    >
                      Counter Pickup (Free)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`min-h-[38px] text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        fulfillment === 'delivery'
                          ? 'bg-white text-[#1C241E] shadow-xs'
                          : 'text-[#4E5750] hover:text-[#1C241E]'
                      }`}
                    >
                      Local Delivery
                    </button>
                  </div>
                </div>

                {fulfillment === 'pickup' ? (
                  <div>
                    <label
                      htmlFor="pickup-window"
                      className="block text-xs uppercase tracking-wider text-[#555E57] mb-1.5"
                    >
                      Pickup Window
                    </label>
                    <select
                      id="pickup-window"
                      value={pickupWindow}
                      onChange={(e) => setPickupWindow(e.target.value)}
                      className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-[#DEDBD2] rounded-lg text-[#1C241E] focus-visible:outline-2 focus-visible:outline-[#1F4D36]"
                    >
                      {PICKUP_WINDOWS.map((win) => (
                        <option key={win} value={win}>
                          {win}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    {remainingForFreeDelivery > 0 ? (
                      <p className="text-xs text-[#555E57] mb-2 tabular-nums">
                        Add ${remainingForFreeDelivery.toFixed(2)} more for free local delivery ($4.50 standard).
                      </p>
                    ) : (
                      <p className="text-xs text-[#1F4D36] font-medium mb-2">
                        Qualifies for free local delivery.
                      </p>
                    )}
                    <label
                      htmlFor="delivery-address"
                      className="block text-xs uppercase tracking-wider text-[#555E57] mb-1.5"
                    >
                      Delivery Street Address
                    </label>
                    <input
                      id="delivery-address"
                      type="text"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Road No. 4, Ameenpur, Hyderabad"
                      className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-[#DEDBD2] rounded-lg text-[#1C241E] placeholder:text-[#78807A] focus-visible:outline-2 focus-visible:outline-[#1F4D36]"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="customer-name"
                      className="block text-xs uppercase tracking-wider text-[#555E57] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Maya Lin"
                      className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-[#DEDBD2] rounded-lg text-[#1C241E] placeholder:text-[#78807A] focus-visible:outline-2 focus-visible:outline-[#1F4D36]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="customer-phone"
                      className="block text-xs uppercase tracking-wider text-[#555E57] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="customer-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 98480 55123"
                      className="w-full min-h-[42px] px-3 py-2 text-sm bg-white border border-[#DEDBD2] rounded-lg text-[#1C241E] placeholder:text-[#78807A] focus-visible:outline-2 focus-visible:outline-[#1F4D36]"
                    />
                  </div>
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#9E2A2B]">
                    {formError}
                  </p>
                )}

                <div className="pt-4 border-t border-[#E5E2DA] space-y-2 text-sm">
                  <div className="flex justify-between text-[#555E57]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#555E57]">
                    <span>{fulfillment === 'pickup' ? 'Pickup' : 'Local Delivery'}</span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#1C241E] pt-1 text-base">
                    <span>Total</span>
                    <span className="tabular-nums">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[44px] px-5 py-3 text-sm font-semibold text-white bg-[#1F4D36] hover:bg-[#163827] rounded-lg transition-colors cursor-pointer tabular-nums"
                >
                  Place Order — ${total.toFixed(2)}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
