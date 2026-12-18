import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AccountNav } from '@/src/components/AccountNav';
import { Button } from '@/src/components/Button';
import { EditorialImage } from '@/src/components/EditorialImage';
import { useStore } from '@/src/context/StoreContext';
import { formatOrderDate, formatPrice } from '@/src/utils/format';

export function OrderHistoryPage() {
  const { orders } = useStore();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      <div className="pb-6">
        <p className="text-[11px] tracking-[0.22em] uppercase text-[#A99B8A]">
          Client Concierge
        </p>
        <h1 className="font-serif text-4xl text-[#202020] mt-1">Order History</h1>
      </div>

      <AccountNav />

      {orders.length === 0 ? (
        <div className="py-20 text-center border border-[#E8E1D7] bg-[#FFFFFF] space-y-4">
          <p className="font-serif text-2xl text-[#202020]">No recorded orders yet</p>
          <Link to="/new-arrivals" className="inline-block">
            <Button>Explore New Arrivals</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <article
              key={order.id}
              className="bg-[#FFFFFF] border border-[#E8E1D7] p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E8E1D7]">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#88847F]">
                    <span className="font-medium text-[#202020] tabular-nums">
                      Order {order.orderNumber}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{formatOrderDate(order.date)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#202020]">{order.status}</span>
                  </div>
                  <p className="text-xs text-[#88847F]">
                    Destination: {order.shippingAddress.city}, {order.shippingAddress.country}
                  </p>
                </div>

                <div className="flex items-center gap-5">
                  <p className="font-serif text-2xl text-[#202020] tabular-nums">
                    {formatPrice(order.total)}
                  </p>
                  <Link
                    to={`/account/tracking/${order.orderNumber}`}
                    className="inline-flex items-center gap-1.5 text-xs tracking-[0.12em] uppercase text-[#202020] border-b border-[#202020] pb-0.5 hover:text-[#88847F]"
                  >
                    Track Order <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {order.items.map((item, idx) => (
                  <div key={`${item.productId}-${idx}`} className="flex items-center gap-4">
                    <div className="w-16 h-20 bg-[#EFECE5] shrink-0 overflow-hidden">
                      <EditorialImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        containerClassName="w-full h-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-serif text-lg text-[#202020] truncate">{item.name}</p>
                      <p className="text-xs text-[#88847F]">
                        {item.color} · {item.size} · Qty {item.quantity}
                      </p>
                      <p className="text-xs text-[#202020] tabular-nums mt-1">
                        {formatPrice(item.unitPrice)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
