import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AccountNav } from '@/src/components/AccountNav';
import { Button } from '@/src/components/Button';
import { useStore } from '@/src/context/StoreContext';

export function AccountPage() {
  const navigate = useNavigate();
  const { user, orders, wishlist, addresses, updateUserProfile, signOut } = useStore();
  const [form, setForm] = useState(user);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile(form);
  };

  const handleLogout = () => {
    signOut();
    navigate('/login');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
        <div>
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#A99B8A]">
            Client Concierge
          </p>
          <h1 className="font-serif text-4xl text-[#202020] mt-1">
            Welcome, {user.firstName} {user.lastName}
          </h1>
        </div>
        <Button variant="ghost" onClick={handleLogout}>
          Sign Out
        </Button>
      </div>

      <AccountNav />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
        <Link
          to="/account/orders"
          className="p-6 bg-[#FFFFFF] border border-[#E8E1D7] hover:border-[#202020] transition-colors"
        >
          <p className="text-[11px] tracking-[0.14em] uppercase text-[#88847F]">Orders</p>
          <p className="font-serif text-3xl text-[#202020] mt-2 tabular-nums">{orders.length}</p>
          <p className="text-xs text-[#88847F] mt-1">View order history &amp; invoices</p>
        </Link>
        <Link
          to="/wishlist"
          className="p-6 bg-[#FFFFFF] border border-[#E8E1D7] hover:border-[#202020] transition-colors"
        >
          <p className="text-[11px] tracking-[0.14em] uppercase text-[#88847F]">Wishlist</p>
          <p className="font-serif text-3xl text-[#202020] mt-2 tabular-nums">{wishlist.length}</p>
          <p className="text-xs text-[#88847F] mt-1">Curated saved silhouettes</p>
        </Link>
        <Link
          to="/account/addresses"
          className="p-6 bg-[#FFFFFF] border border-[#E8E1D7] hover:border-[#202020] transition-colors"
        >
          <p className="text-[11px] tracking-[0.14em] uppercase text-[#88847F]">Addresses</p>
          <p className="font-serif text-3xl text-[#202020] mt-2 tabular-nums">{addresses.length}</p>
          <p className="text-xs text-[#88847F] mt-1">Manage delivery destinations</p>
        </Link>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-[#FFFFFF] border border-[#E8E1D7] p-6 sm:p-8 space-y-6"
      >
        <h2 className="font-serif text-2xl text-[#202020]">Personal Details &amp; Preferences</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
              First Name
            </label>
            <input
              type="text"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020]"
            />
          </div>
          <div>
            <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
              Last Name
            </label>
            <input
              type="text"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020]"
            />
          </div>
          <div>
            <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020]"
            />
          </div>
          <div>
            <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
              Phone
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] tracking-[0.14em] uppercase text-[#88847F] mb-1.5">
              Preferred Maison
            </label>
            <select
              value={form.preferredBoutique}
              onChange={(e) => setForm({ ...form, preferredBoutique: e.target.value })}
              className="w-full bg-[#F7F5F0] border border-[#E8E1D7] px-3.5 py-2.5 text-sm text-[#202020]"
            >
              <option value="Florence Flagship · Via dei Serragli 118">
                Florence Flagship · Via dei Serragli 118
              </option>
              <option value="Milan Showroom · Via Solferino 18">
                Milan Showroom · Via Solferino 18
              </option>
            </select>
          </div>
        </div>

        <label className="inline-flex items-center gap-2.5 text-xs text-[#202020] cursor-pointer">
          <input
            type="checkbox"
            checked={form.newsletterOptIn}
            onChange={(e) => setForm({ ...form, newsletterOptIn: e.target.checked })}
            className="accent-[#202020] w-4 h-4"
          />
          Receive private lookbook previews and Florence Atelier invitations
        </label>

        <div>
          <Button type="submit">Save Profile Changes</Button>
        </div>
      </form>
    </div>
  );
}
