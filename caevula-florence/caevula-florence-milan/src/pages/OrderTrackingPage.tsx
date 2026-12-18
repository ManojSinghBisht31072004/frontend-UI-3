import { Check } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { AccountNav } from '@/src/components/AccountNav';
import { EditorialImage } from '@/src/components/EditorialImage';
import { useStore } from '@/src/context/StoreContext';
import { OrderStage } from '@/src/types';
import { formatOrderDate, formatPrice } from '@/src/utils/format';

const ORDER_STAGES: OrderStage[] = [
  'Placed',
  'Confirmed',
  'Dispatched',
  'Out for Delivery',
  'Delivered',
];

export function OrderTrackingPage() {
  const { orderNumber } = useParams<{ orderNumber?: string }>();
  const { orders } = useStore();

  const selectedOrder =
    orders.find((o) => o.orderNumber === orderNumber) || orders[0];

  if (!selectedOrder) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
        <h1 className="font-serif text-4xl text-[#202020] pb-6">Order Tracking</h1>
        <AccountNav />
        <p className="text-sm text-[#88847F]">No active shipments to track.</p>
      </div>
    );
  }

  const currentStageIndex = ORDER_STAGES.indexOf(selectedOrder.status);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#A99B8A]">
            Client Concierge
          </p>
          <h1 className="font-serif text-4xl text-[#202020] mt-1">Order Tracking</h1>
        </div>

        {orders.length > 1 && (
          <div className="flex items-center gap-2">
            {orders.map((ord) => (
              <Link
                key={ord.id}
                to={`/account/tracking/${ord.orderNumber}`}
                className={`px-3 py-1.5 text-xs tabular-nums border transition-colors ${
                  ord.orderNumber === selectedOrder.orderNumber
                    ? 'bg-[#202020] text-[#F7F5F0] border-[#202020]'
                    : 'bg-[#FFFFFF] text-[#88847F] border-[#E8E1D7] hover:text-[#202020]'
                }`}
              >
                {ord.orderNumber}
              </Link>
            ))}
          </div>
        )}
      </div>

      <AccountNav />

      <div className="bg-[#FFFFFF] border border-[#E8E1D7] p-6 sm:p-10 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 pb-8 border-b border-[#E8E1D7]">
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#88847F]">Order Number</p>
            <p className="text-sm font-medium text-[#202020] mt-1 tabular-nums">
              {selectedOrder.orderNumber}
            </p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#88847F]">Tracking Code</p>
            <p className="text-sm font-medium text-[#202020] mt-1 tabular-nums">
              {selectedOrder.trackingNumber}
            </p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#88847F]">Courier</p>
            <p className="text-sm text-[#202020] mt-1">{selectedOrder.carrier}</p>
          </div>
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#88847F]">
              Estimated Arrival
            </p>
            <p className="text-sm text-[#202020] mt-1">{selectedOrder.estimatedDelivery}</p>
          </div>
        </div>

        {/* 5-Step Progress Tracker */}
        <div className="space-y-6">
          <h2 className="font-serif text-2xl text-[#202020]">
            Shipment Progress · {selectedOrder.status}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {ORDER_STAGES.map((stage, idx) => {
              const completed = idx <= currentStageIndex;
              const isCurrent = idx === currentStageIndex;
              const timestamp = selectedOrder.stageTimestamps[stage];

              return (
                <div
                  key={stage}
                  className={`p-4 border transition-colors ${
                    isCurrent
                      ? 'border-[#202020] bg-[#F7F5F0]'
                      : completed
                      ? 'border-[#A99B8A] bg-[#FFFFFF]'
                      : 'border-[#E8E1D7] bg-[#FFFFFF] opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] tabular-nums text-[#88847F]">
                      0{idx + 1}
                    </span>
                    <span
                      className={`w-5 h-5 flex items-center justify-center border ${
                        completed
                          ? 'bg-[#202020] border-[#202020] text-[#F7F5F0]'
                          : 'border-[#E8E1D7] text-transparent'
                      }`}
                    >
                      <Check className="w-3 h-3" strokeWidth={2} />
                    </span>
                  </div>
                  <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#202020]">
                    {stage}
                  </p>
                  <p className="text-[11px] text-[#88847F] mt-1">
                    {timestamp || (completed ? formatOrderDate(selectedOrder.date) : 'Pending')}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#E8E1D7]">
          <div className="space-y-3">
            <h3 className="text-[11px] tracking-[0.14em] uppercase text-[#88847F]">
              Delivery Destination
            </h3>
            <div className="text-sm text-[#202020] space-y-1">
              <p className="font-medium">{selectedOrder.shippingAddress.fullName}</p>
              <p>{selectedOrder.shippingAddress.line1}</p>
              {selectedOrder.shippingAddress.line2 && <p>{selectedOrder.shippingAddress.line2}</p>}
              <p>
                {selectedOrder.shippingAddress.postalCode} {selectedOrder.shippingAddress.city},{' '}
                {selectedOrder.shippingAddress.country}
              </p>
              <p className="text-xs text-[#88847F] pt-1">{selectedOrder.shippingAddress.phone}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-[11px] tracking-[0.14em] uppercase text-[#88847F]">
              Items in Dispatch ({selectedOrder.items.length})
            </h3>
            <div className="space-y-3">
              {selectedOrder.items.map((item, i) => (
                <div key={`${item.productId}-${i}`} className="flex items-center gap-3">
                  <div className="w-12 h-14 bg-[#EFECE5] shrink-0 overflow-hidden">
                    <EditorialImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      containerClassName="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[#202020] truncate">{item.name}</p>
                    <p className="text-xs text-[#88847F]">
                      {item.color} · {item.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="text-xs tabular-nums text-[#202020]">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
