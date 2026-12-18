import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { AccountNav } from '@/src/components/AccountNav';
import { Button } from '@/src/components/Button';
import { useStore } from '@/src/context/StoreContext';
import { SavedAddress } from '@/src/types';

const EMPTY_FORM: Omit<SavedAddress, 'id'> = {
  label: '',
  fullName: '',
  line1: '',
  line2: '',
  city: '',
  postalCode: '',
  country: 'Italy',
  phone: '',
  isDefault: false,
};

export function SavedAddressesPage() {
  const {
    addresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
  } = useStore();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Omit<SavedAddress, 'id'>>(EMPTY_FORM);

  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const openEdit = (addr: SavedAddress) => {
    setEditingId(addr.id);
    setForm({
      label: addr.label,
      fullName: addr.fullName,
      line1: addr.line1,
      line2: addr.line2 || '',
      city: addr.city,
      postalCode: addr.postalCode,
      country: addr.country,
      phone: addr.phone,
      isDefault: addr.isDefault,
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.label.trim() || !form.fullName.trim() || !form.line1.trim() || !form.city.trim()) {
      return;
    }
    if (editingId) {
      updateAddress(editingId, form);
    } else {
      addAddress(form);
    }
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#A99B8A]">
            Client Concierge
          </p>
          <h1 className="font-serif text-4xl text-[#202020] mt-1">Saved Addresses</h1>
        </div>
        <Button onClick={openNew}>
          <Plus className="w-3.5 h-3.5" /> Add Address
        </Button>
      </div>

      <AccountNav />

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-10 bg-[#FFFFFF] border border-[#202020] p-6 sm:p-8 space-y-5"
        >
          <h2 className="font-serif text-2xl text-[#202020]">
            {editingId ? 'Edit Address' : 'New Delivery Address'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                Address Label *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Milan Studio"
                value={form.label}
                onChange={(e) => setForm({ ...form, label: e.target.value })}
                className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                Recipient Full Name *
              </label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                Street Address *
              </label>
              <input
                type="text"
                required
                value={form.line1}
                onChange={(e) => setForm({ ...form, line1: e.target.value })}
                className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                City *
              </label>
              <input
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                Postal Code
              </label>
              <input
                type="text"
                value={form.postalCode}
                onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                Country
              </label>
              <input
                type="text"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
                Telephone
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-[#202020] cursor-pointer">
            <input
              type="checkbox"
              checked={form.isDefault}
              onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
              className="accent-[#202020] w-4 h-4"
            />
            Set as default delivery destination
          </label>

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit">Save Address</Button>
            <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {addresses.map((addr) => (
          <article
            key={addr.id}
            className={`p-6 bg-[#FFFFFF] border flex flex-col justify-between gap-6 ${
              addr.isDefault ? 'border-[#202020]' : 'border-[#E8E1D7]'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl text-[#202020]">{addr.label}</h3>
                {addr.isDefault && (
                  <span className="text-[11px] tracking-[0.14em] uppercase text-[#A99B8A]">
                    Default
                  </span>
                )}
              </div>
              <div className="text-sm text-[#202020]/90 space-y-0.5 pt-1">
                <p>{addr.fullName}</p>
                <p>{addr.line1}</p>
                {addr.line2 && <p>{addr.line2}</p>}
                <p>
                  {addr.postalCode} {addr.city}, {addr.country}
                </p>
                <p className="text-xs text-[#88847F] pt-1">{addr.phone}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E8E1D7] flex items-center justify-between">
              {!addr.isDefault ? (
                <button
                  type="button"
                  onClick={() => setDefaultAddress(addr.id)}
                  className="text-xs tracking-[0.12em] uppercase text-[#202020] border-b border-[#202020] pb-0.5 cursor-pointer"
                >
                  Set as Default
                </button>
              ) : (
                <span className="text-xs text-[#88847F]">Primary destination</span>
              )}

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => openEdit(addr)}
                  aria-label={`Edit ${addr.label}`}
                  className="p-2 text-[#88847F] hover:text-[#202020] cursor-pointer"
                >
                  <Pencil className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => deleteAddress(addr.id)}
                  aria-label={`Delete ${addr.label}`}
                  className="p-2 text-[#88847F] hover:text-[#202020] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
