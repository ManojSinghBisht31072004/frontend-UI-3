import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin, PackageCheck, Truck } from 'lucide-react';
import { FloatingPillHeader } from '../components/FloatingPillHeader';
import { IndiaNetworkMap } from '../components/IndiaNetworkMap';
import { useInventory } from '../context/InventoryContext';

export const MobileHomePage: React.FC = () => {
  const { warehouses, movements } = useInventory();

  return (
    <div className="min-h-screen bg-[#F7F8F3] text-[#252D29]">
      {/* Floating Pill Header per user reference */}
      <FloatingPillHeader />

      {/* Main Responsive Composition */}
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Editorial Hero Column */}
          <div className="max-w-xl">
            <div className="mb-5 flex items-center gap-3">
              <img
                src="/images/polytrack-mark.svg"
                alt="POLYTRACK symbol"
                className="h-10 w-10 rounded-xl shadow-sm"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="text-xs font-extrabold tracking-[0.14em] text-[#123C32]">
                  POLYTRACK
                </div>
                <div className="text-xs font-medium text-[#78847D]">
                  Intelligent Inventory Control
                </div>
              </div>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#123C32] sm:text-5xl lg:text-[56px]">
              Complete visibility. Smarter inventory.
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[#5C6861] sm:text-lg">
              450+ polymer grades. 16 stock points. One connected operation across purchase,
              import, reservation, dispatch, and demand intelligence.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/inventory"
                className="inline-flex items-center gap-2 rounded-full bg-[#15966B] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#123C32]"
              >
                Explore Inventory
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/inventory?tab=movements"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4DDD1] bg-white px-6 py-3.5 text-sm font-bold text-[#123C32] transition-colors hover:border-[#15966B] hover:bg-[#F0F5EE]"
              >
                View Operations
                <ArrowUpRight className="h-4 w-4 text-[#15966B]" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E5EAE3] pt-6">
              <div>
                <div className="font-mono text-2xl font-bold text-[#123C32] tabular-nums">
                  450+
                </div>
                <div className="mt-0.5 text-xs font-medium text-[#78847D]">
                  Polymer Grades
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-[#123C32] tabular-nums">
                  16
                </div>
                <div className="mt-0.5 text-xs font-medium text-[#78847D]">
                  Indian Stock Points
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-[#123C32] tabular-nums">
                  0.001
                </div>
                <div className="mt-0.5 text-xs font-medium text-[#78847D]">
                  MT Precision Ledger
                </div>
              </div>
            </div>
          </div>

          {/* 9:16 Portrait Visual Centerpiece Card */}
          <div className="mx-auto w-full max-w-[390px]">
            <div className="overflow-hidden rounded-[32px] border border-[#DCE4D9] bg-white p-5 shadow-floating">
              {/* Mini forest-green header strip inside preview */}
              <div className="rounded-2xl bg-[#123C32] p-5 text-white">
                <div className="flex items-center justify-between text-xs text-[#B7C9C0]">
                  <span>Total Active Stock</span>
                  <span className="font-mono font-semibold text-[#C8ED70]">+14.2%</span>
                </div>
                <div className="mt-1.5 font-mono text-[38px] font-bold leading-none tracking-tight text-white tabular-nums">
                  8,450 <span className="text-lg font-semibold text-[#C8ED70]">MT</span>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-white/12 pt-4">
                  <div>
                    <div className="text-[11px] text-[#9CB3A8]">Available</div>
                    <div className="mt-0.5 font-mono text-sm font-bold text-[#C8ED70] tabular-nums">
                      5,210 MT
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#9CB3A8]">Reserved</div>
                    <div className="mt-0.5 font-mono text-sm font-bold text-[#E9A34A] tabular-nums">
                      1,100 MT
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#9CB3A8]">In Transit</div>
                    <div className="mt-0.5 font-mono text-sm font-bold text-white tabular-nums">
                      2,140 MT
                    </div>
                  </div>
                </div>
              </div>

              {/* India Warehouse Network Visualization */}
              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-[#123C32]">
                    <MapPin className="h-3.5 w-3.5 text-[#15966B]" />
                    India Stock Network
                  </span>
                  <span className="text-[11px] font-medium text-[#78847D]">6 States</span>
                </div>
                <IndiaNetworkMap warehouses={warehouses} compact />
              </div>

              {/* Live Stock Movement Activity */}
              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-[#123C32]">Live Stock Activity</span>
                  <Link
                    to="/inventory?tab=movements"
                    className="text-[11px] font-semibold text-[#15966B] hover:underline"
                  >
                    View all
                  </Link>
                </div>
                <div className="divide-y divide-[#EFF3ED] rounded-2xl border border-[#E5EAE3] bg-[#FAFBF8]">
                  {movements.slice(0, 3).map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EAF4EE] text-[#15966B]">
                          {m.type === 'GRN' ? (
                            <PackageCheck className="h-4 w-4" />
                          ) : (
                            <Truck className="h-4 w-4" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold text-[#252D29]">
                            {m.gradeCode} · {m.type}
                          </div>
                          <div className="truncate text-[11px] text-[#78847D]">
                            {m.docNumber} · {m.timestamp}
                          </div>
                        </div>
                      </div>
                      <div className="shrink-0 font-mono text-xs font-bold text-[#123C32] tabular-nums">
                        {m.volumeMT > 0 ? '+' : ''}
                        {m.volumeMT} MT
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
