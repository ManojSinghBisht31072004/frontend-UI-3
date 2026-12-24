import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../components/AdminLayout';
import { APP_CONFIG } from '../config';
import { useAppContext } from '../context/AppContext';

export function AdminSettingsPage() {
  const { setCookieModalOpen, gdprRequests } = useAppContext();
  const [activeTab, setActiveTab] = useState<'general' | 'privacy'>('general');

  return (
    <AdminLayout
      title="Settings"
      subtitle="Workspace details, compliance notes, and privacy queue."
    >
      <div className="space-y-6">
        <div className="border-b border-[#E7DBD1] flex gap-6">
          {(
            [
              { id: 'general', label: 'General' },
              { id: 'privacy', label: 'GDPR & Privacy' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'border-[#C4683F] text-[#1F1A17]'
                  : 'border-transparent text-[#66584F] hover:text-[#1F1A17]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'general' ? (
          <div className="max-w-xl rounded-xl border border-[#E7DBD1] bg-white p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#1F1A17]">Workspace Profile</h2>
            <dl className="divide-y divide-[#F2E8DF] text-sm">
              <div className="flex justify-between py-2.5">
                <dt className="text-[#66584F]">Platform Name</dt>
                <dd className="font-semibold text-[#1F1A17]">{APP_CONFIG.brandName}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#66584F]">Environment Mode</dt>
                <dd className="font-mono text-[#26201D]">{APP_CONFIG.mode}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#66584F]">Support Contact</dt>
                <dd className="text-[#26201D]">{APP_CONFIG.supportEmail}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#66584F]">External Integration Flag</dt>
                <dd className="font-mono text-[#66584F]">
                  {APP_CONFIG.externalIntegrationEnabled ? 'enabled' : 'mock-only'}
                </dd>
              </div>
            </dl>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="rounded-xl border border-[#E7DBD1] bg-white p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-[#1F1A17]">Cookie Controls &amp; Policies</h2>
                <p className="mt-1 text-sm text-[#66584F]">
                  Open the consent modal or inspect sample draft policy templates.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setCookieModalOpen(true)}
                  className="rounded-md border border-[#1F1A17] px-4 py-2 text-xs font-semibold text-[#1F1A17] hover:bg-[#1F1A17] hover:text-white cursor-pointer"
                >
                  Cookie Preferences
                </button>
                <Link
                  to="/legal/privacy"
                  className="rounded-md bg-[#F6ECE4] px-4 py-2 text-xs font-semibold text-[#1F1A17] hover:bg-[#E5D3C5]"
                >
                  Privacy Template
                </Link>
              </div>
            </div>

            <div className="rounded-xl border border-[#E7DBD1] bg-white overflow-hidden">
              <div className="px-6 py-4 border-b border-[#EFE3D8]">
                <h3 className="text-base font-semibold text-[#1F1A17]">GDPR Data Requests Queue</h3>
              </div>
              <div className="divide-y divide-[#F2E8DF]">
                {gdprRequests.map((req) => (
                  <div
                    key={req.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 text-sm"
                  >
                    <div>
                      <p className="font-medium text-[#1F1A17] capitalize">
                        {req.id} · {req.type} request
                      </p>
                      <p className="text-xs text-[#66584F]">
                        {req.requesterEmail} — {req.details}
                      </p>
                    </div>
                    <span className="text-xs capitalize font-medium text-[#66584F]">
                      {req.status.replace('_', ' ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
