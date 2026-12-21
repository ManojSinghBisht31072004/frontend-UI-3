import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, CheckCircle2, Minus, Plus, X } from 'lucide-react';
import { NewsletterForm } from '@/src/components/NewsletterForm';
import { TicketProgressBar } from '@/src/components/TicketProgressBar';
import { FESTIVAL_DAYS } from '@/src/data/days';
import { TICKET_PRODUCTS } from '@/src/data/tickets';
import { FestivalDayId, TicketProduct } from '@/src/types/festival';

export function TicketsPage() {
  const [searchParams] = useSearchParams();
  const preselectedId = searchParams.get('select');

  const initialTicket = useMemo(
    () => TICKET_PRODUCTS.find((t) => t.id === preselectedId && t.status !== 'sold-out') || null,
    [preselectedId]
  );

  const [selectedTicket, setSelectedTicket] = useState<TicketProduct | null>(initialTicket);
  const [quantity, setQuantity] = useState(1);
  const [selectedDay, setSelectedDay] = useState<FestivalDayId>('fri');
  const [orderCompleted, setOrderCompleted] = useState(false);

  const openSelector = (ticket: TicketProduct) => {
    if (ticket.status === 'sold-out') {
      document.getElementById('second-release-waitlist')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setSelectedTicket(ticket);
    setQuantity(1);
    setOrderCompleted(false);
  };

  return (
    <div className="min-h-screen bg-[#0B0C0E] pb-16">
      {/* Header */}
      <section className="border-b border-white/8 bg-[#111317] pt-8 pb-8 sm:pt-12 sm:pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F4F5F7]">
            Tickets & Passes
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#9EA4B0]">
            Choose your weekend experience below. Ticket stock, pricing, and checkout are fictional demonstration data ready for WooCommerce integration.
          </p>

          <div className="mt-6">
            <TicketProgressBar />
          </div>
        </div>
      </section>

      {/* Ticket Tier Grid */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TICKET_PRODUCTS.map((ticket) => {
            const soldOut = ticket.status === 'sold-out';
            return (
              <article
                key={ticket.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                  ticket.featured
                    ? 'border-[#C8FF00]/65 bg-[#151A13]'
                    : soldOut
                    ? 'border-white/8 bg-[#111317] opacity-80'
                    : 'border-white/10 bg-[#14171D]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={
                        soldOut
                          ? 'font-semibold text-[#9EA4B0]'
                          : ticket.featured
                          ? 'font-bold text-[#C8FF00]'
                          : ticket.status === 'low'
                          ? 'font-semibold text-[#FF9F75]'
                          : 'font-semibold text-[#C7CCD6]'
                      }
                    >
                      {ticket.badgeText || ticket.availabilityLabel}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight text-[#F4F5F7]">
                    {ticket.name}
                  </h2>
                  <p className="mt-1 text-xs text-[#9EA4B0]">{ticket.subtitle}</p>

                  <p className="mt-5 font-mono-tabular text-4xl font-bold text-[#F4F5F7]">
                    {ticket.currencySymbol}
                    {ticket.price}
                    <span className="ml-1 font-sans text-xs font-normal text-[#9EA4B0]">
                      / pass (demo)
                    </span>
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/8 pt-4 text-sm text-[#D2D6DF]">
                    {ticket.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  {ticket.badgeText && (
                    <p className="mb-2 text-center text-xs text-[#9EA4B0]">
                      {ticket.availabilityLabel}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => openSelector(ticket)}
                    className={`flex min-h-[46px] w-full items-center justify-center rounded-full px-5 text-sm font-bold transition-colors ${
                      ticket.featured
                        ? 'bg-[#C8FF00] text-[#0B0C0E] hover:bg-[#D6FF3D]'
                        : soldOut
                        ? 'border border-white/14 bg-transparent text-[#C7CCD6] hover:border-white/30'
                        : 'border border-white/20 bg-[#1B1F27] text-[#F4F5F7] hover:border-[#C8FF00] hover:text-[#C8FF00]'
                    }`}
                  >
                    {ticket.ctaLabel}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Second release waitlist */}
        <div id="second-release-waitlist" className="mt-14">
          <NewsletterForm
            heading="Missed the First Release?"
            description="Join the list and be the first to know when the next tickets drop."
            buttonLabel="Join Waitlist"
          />
        </div>
      </section>

      {/* Demo Ticket Selection / Cart Preview Drawer */}
      {selectedTicket && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ticket-drawer-title"
        >
          <div className="w-full max-w-md rounded-t-3xl border border-white/14 bg-[#171A20] p-6 sm:rounded-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#C8FF00]">Demo Order Summary</p>
                <h2 id="ticket-drawer-title" className="mt-1 font-display text-3xl font-extrabold text-[#F4F5F7]">
                  {selectedTicket.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTicket(null)}
                aria-label="Close ticket summary"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-[#C7CCD6] hover:text-[#F4F5F7]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {orderCompleted ? (
              <div className="mt-6 rounded-2xl border border-[#C8FF00]/35 bg-[#121611] p-5">
                <CheckCircle2 className="h-7 w-7 text-[#C8FF00]" />
                <h3 className="mt-3 font-display text-2xl font-bold text-[#F4F5F7]">
                  Demo Checkout Preview Complete
                </h3>
                <p className="mt-1.5 text-sm text-[#C7CCD6]">
                  Reserved {quantity} × {selectedTicket.name}
                  {selectedTicket.id === 'single-day'
                    ? ` (${FESTIVAL_DAYS.find((d) => d.id === selectedDay)?.label})`
                    : ''}{' '}
                  for sample total{' '}
                  <strong className="font-mono-tabular text-[#F4F5F7]">
                    {selectedTicket.currencySymbol}
                    {selectedTicket.price * quantity}
                  </strong>
                  . No real payment was processed.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedTicket(null)}
                  className="mt-5 min-h-[44px] w-full rounded-full bg-[#C8FF00] text-sm font-bold text-[#0B0C0E]"
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                {selectedTicket.id === 'single-day' && (
                  <div>
                    <p className="mb-2 text-xs font-semibold text-[#C7CCD6]">Choose Festival Day</p>
                    <div className="grid grid-cols-3 gap-2">
                      {FESTIVAL_DAYS.map((day) => (
                        <button
                          key={day.id}
                          type="button"
                          onClick={() => setSelectedDay(day.id)}
                          className={`min-h-[42px] rounded-xl text-xs font-bold transition-colors ${
                            selectedDay === day.id
                              ? 'bg-[#C8FF00] text-[#0B0C0E]'
                              : 'border border-white/14 bg-[#111317] text-[#C7CCD6]'
                          }`}
                        >
                          {day.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between border-y border-white/10 py-4">
                  <span className="text-sm font-medium text-[#C7CCD6]">Quantity</span>
                  <div className="inline-flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/14 bg-[#111317] text-[#F4F5F7]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-6 text-center font-mono-tabular text-lg font-bold text-[#F4F5F7]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(8, q + 1))}
                      aria-label="Increase quantity"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/14 bg-[#111317] text-[#F4F5F7]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#9EA4B0]">Sample Total</span>
                  <span className="font-mono-tabular text-3xl font-bold text-[#F4F5F7]">
                    {selectedTicket.currencySymbol}
                    {selectedTicket.price * quantity}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setOrderCompleted(true)}
                  className="min-h-[48px] w-full rounded-full bg-[#C8FF00] text-sm font-extrabold text-[#0B0C0E] hover:bg-[#D6FF3D] transition-colors"
                >
                  Preview Checkout (Demo)
                </button>
                <p className="text-center text-xs text-[#737A87]">
                  Prototype only · Not connected to WooCommerce or live payment processing.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
