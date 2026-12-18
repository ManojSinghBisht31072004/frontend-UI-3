import { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/src/components/Button';
import { EditorialImage } from '@/src/components/EditorialImage';
import { BRAND_CONFIG } from '@/src/config';
import { useStore } from '@/src/context/StoreContext';
import { formatPrice } from '@/src/utils/format';

export function CheckoutPage() {
  const navigate = useNavigate();
  const {
    products,
    cart,
    cartSubtotal,
    user,
    addresses,
    placeDemoOrder,
  } = useStore();

  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];

  const [email, setEmail] = useState(user.email);
  const [fullName, setFullName] = useState(
    defaultAddr?.fullName || `${user.firstName} ${user.lastName}`
  );
  const [line1, setLine1] = useState(defaultAddr?.line1 || '');
  const [city, setCity] = useState(defaultAddr?.city || '');
  const [postalCode, setPostalCode] = useState(defaultAddr?.postalCode || '');
  const [country, setCountry] = useState(defaultAddr?.country || 'Italy');
  const [phone, setPhone] = useState(defaultAddr?.phone || user.phone);
  const [shippingMethod, setShippingMethod] = useState<'express' | 'atelier-pickup'>('express');
  const [cardLabel, setCardLabel] = useState('Demo Client Card ···· 4021');
  const [error, setError] = useState('');

  const resolvedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const shippingFee =
    shippingMethod === 'atelier-pickup' || cartSubtotal >= BRAND_CONFIG.freeShippingThreshold
      ? 0
      : BRAND_CONFIG.standardShippingFee;

  if (resolvedItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-6">
        <h1 className="font-serif text-4xl text-[#202020]">Checkout</h1>
        <p className="text-sm text-[#88847F]">
          Your shopping bag is currently empty. Select pieces before proceeding to checkout.
        </p>
        <Link to="/new-arrivals" className="inline-block">
          <Button>Return to Storefront</Button>
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !fullName.trim() || !line1.trim() || !city.trim() || !postalCode.trim()) {
      setError('Please complete all required contact and delivery fields.');
      return;
    }
    setError('');
    const order = placeDemoOrder({
      shippingAddress: {
        fullName,
        line1,
        city,
        postalCode,
        country,
        phone,
      },
      shippingMethod,
    });
    navigate(`/account/tracking/${order.orderNumber}`);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      <div className="mb-8 p-4 bg-[#FFFFFF] border border-[#A99B8A] flex items-start gap-3">
        <ShieldAlert className="w-4 h-4 text-[#202020] shrink-0 mt-0.5" strokeWidth={1.5} />
        <div className="text-xs leading-relaxed text-[#202020]">
          <span className="uppercase tracking-[0.14em] font-medium">
            Demo Checkout Prototype · No Payment Processed
          </span>
          <p className="text-[#88847F] mt-0.5">
            This interactive flow demonstrates CAEVULA&apos;s order experience. Do not enter real payment card details; submitting records a local demo order in your Order History and Tracking views.
          </p>
        </div>
      </div>

      <h1 className="font-serif text-4xl text-[#202020] pb-8 border-b border-[#E8E1D7]">
        Checkout
      </h1>

      <form
        onSubmit={handleSubmit}
        className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
      >
        <div className="lg:col-span-7 space-y-10">
          {error && (
            <div className="p-4 border border-[#202020] bg-[#FFFFFF] text-xs text-[#202020]">
              {error}
            </div>
          )}

          {/* Contact */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-[#202020]">01. Contact Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020] focus:outline-none focus:border-[#202020]"
                />
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                  Telephone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020] focus:outline-none focus:border-[#202020]"
                />
              </div>
            </div>
          </section>

          {/* Delivery Address */}
          <section className="space-y-4 pt-8 border-t border-[#E8E1D7]">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl text-[#202020]">02. Delivery Address</h2>
              {addresses.length > 0 && (
                <select
                  aria-label="Choose saved address"
                  onChange={(e) => {
                    const found = addresses.find((a) => a.id === e.target.value);
                    if (found) {
                      setFullName(found.fullName);
                      setLine1(found.line1);
                      setCity(found.city);
                      setPostalCode(found.postalCode);
                      setCountry(found.country);
                      setPhone(found.phone);
                    }
                  }}
                  className="bg-[#FFFFFF] border border-[#E8E1D7] px-3 py-1.5 text-xs text-[#202020]"
                >
                  {addresses.map((addr) => (
                    <option key={addr.id} value={addr.id}>
                      {addr.label} ({addr.city})
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                  Recipient Full Name *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020] focus:outline-none focus:border-[#202020]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                  Street Address *
                </label>
                <input
                  type="text"
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020] focus:outline-none focus:border-[#202020]"
                />
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020] focus:outline-none focus:border-[#202020]"
                />
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                  Postal Code *
                </label>
                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020] focus:outline-none focus:border-[#202020]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                  Country
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020] focus:outline-none focus:border-[#202020]"
                />
              </div>
            </div>
          </section>

          {/* Shipping Method */}
          <section className="space-y-4 pt-8 border-t border-[#E8E1D7]">
            <h2 className="font-serif text-2xl text-[#202020]">03. Delivery Method</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label
                className={`p-4 border bg-[#FFFFFF] cursor-pointer transition-colors ${
                  shippingMethod === 'express' ? 'border-[#202020]' : 'border-[#E8E1D7]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-[0.1em]">
                    DHL Express Courier
                  </span>
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === 'express'}
                    onChange={() => setShippingMethod('express')}
                    className="accent-[#202020]"
                  />
                </div>
                <p className="text-xs text-[#88847F] mt-2">
                  2–4 business days · Signature required
                </p>
              </label>

              <label
                className={`p-4 border bg-[#FFFFFF] cursor-pointer transition-colors ${
                  shippingMethod === 'atelier-pickup' ? 'border-[#202020]' : 'border-[#E8E1D7]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-[0.1em]">
                    Florence Atelier Collection
                  </span>
                  <input
                    type="radio"
                    name="shipping"
                    checked={shippingMethod === 'atelier-pickup'}
                    onChange={() => setShippingMethod('atelier-pickup')}
                    className="accent-[#202020]"
                  />
                </div>
                <p className="text-xs text-[#88847F] mt-2">
                  Private appointment · Via dei Serragli 118
                </p>
              </label>
            </div>
          </section>

          {/* Demo Payment UI */}
          <section className="space-y-4 pt-8 border-t border-[#E8E1D7]">
            <h2 className="font-serif text-2xl text-[#202020]">
              04. Payment Reference (Demo Only)
            </h2>
            <div className="p-5 bg-[#FFFFFF] border border-[#E8E1D7] space-y-3">
              <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F]">
                Simulated Payment Instrument
              </label>
              <input
                type="text"
                value={cardLabel}
                onChange={(e) => setCardLabel(e.target.value)}
                className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020]"
              />
              <p className="text-[11px] text-[#88847F]">
                No real charge or external payment gateway call is executed.
              </p>
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5 bg-[#FFFFFF] border border-[#E8E1D7] p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
          <h2 className="font-serif text-2xl text-[#202020]">Order Summary</h2>

          <div className="divide-y divide-[#E8E1D7]">
            {resolvedItems.map(({ product, selectedColor, selectedSize, quantity }) => (
              <div
                key={`${product.id}-${selectedColor}-${selectedSize}`}
                className="py-3.5 flex items-center gap-4"
              >
                <div className="w-16 h-20 bg-[#EFECE5] shrink-0 overflow-hidden">
                  <EditorialImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-base text-[#202020] truncate">{product.name}</p>
                  <p className="text-xs text-[#88847F]">
                    {selectedColor} · {selectedSize} · Qty {quantity}
                  </p>
                </div>
                <p className="text-xs font-medium text-[#202020] tabular-nums">
                  {formatPrice(product.price * quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 pt-4 border-t border-[#E8E1D7] text-sm">
            <div className="flex justify-between">
              <span className="text-[#88847F]">Subtotal</span>
              <span className="tabular-nums">{formatPrice(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#88847F]">Shipping</span>
              <span className="tabular-nums">
                {shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#E8E1D7] items-baseline">
              <span className="text-xs uppercase tracking-[0.14em]">Total</span>
              <span className="font-serif text-2xl tabular-nums">
                {formatPrice(cartSubtotal + shippingFee)}
              </span>
            </div>
          </div>

          <Button type="submit" fullWidth>
            Place Demo Order
          </Button>
        </aside>
      </form>
    </div>
  );
}
