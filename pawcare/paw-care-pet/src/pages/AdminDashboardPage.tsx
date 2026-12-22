import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ADMIN_SECTIONS,
  AdminLayout,
  type AdminSectionId,
} from '@/components/AdminLayout';
import { AdminOverview } from '@/components/admin/AdminOverview';
import { AdminAppointments } from '@/components/admin/AdminAppointments';
import { AdminCareTeam } from '@/components/admin/AdminCareTeam';
import { AdminContent } from '@/components/admin/AdminContent';
import { AdminSettings } from '@/components/admin/AdminSettings';

export function AdminDashboardPage() {
  const [params, setParams] = useSearchParams();

  const resolveSection = (raw: string | null): AdminSectionId => {
    const match = ADMIN_SECTIONS.find((s) => s.id === raw);
    return match ? match.id : 'overview';
  };

  const [activeSection, setActiveSection] = useState<AdminSectionId>(() =>
    resolveSection(params.get('section')),
  );
  const [activeTab, setActiveTab] = useState<string>(() => {
    const section = ADMIN_SECTIONS.find(
      (s) => s.id === resolveSection(params.get('section')),
    )!;
    const requestedTab = params.get('tab');
    return section.tabs.some((t) => t.id === requestedTab)
      ? requestedTab!
      : section.tabs[0].id;
  });

  useEffect(() => {
    const nextSection = resolveSection(params.get('section'));
    const sectionObj = ADMIN_SECTIONS.find((s) => s.id === nextSection)!;
    const requestedTab = params.get('tab');
    const nextTab = sectionObj.tabs.some((t) => t.id === requestedTab)
      ? requestedTab!
      : sectionObj.tabs[0].id;
    setActiveSection(nextSection);
    setActiveTab(nextTab);
  }, [params]);

  const selectSection = (sectionId: AdminSectionId, tabOverride?: string) => {
    const sectionObj = ADMIN_SECTIONS.find((s) => s.id === sectionId)!;
    const nextTab =
      tabOverride && sectionObj.tabs.some((t) => t.id === tabOverride)
        ? tabOverride
        : sectionObj.tabs[0].id;
    setActiveSection(sectionId);
    setActiveTab(nextTab);
    setParams({ section: sectionId, tab: nextTab }, { replace: true });
  };

  const selectTab = (tabId: string) => {
    setActiveTab(tabId);
    setParams({ section: activeSection, tab: tabId }, { replace: true });
  };

  return (
    <AdminLayout
      activeSection={activeSection}
      activeTab={activeTab}
      onSelectSection={(sec) => selectSection(sec)}
      onSelectTab={selectTab}
    >
      {activeSection === 'overview' && (
        <AdminOverview
          activeTab={activeTab}
          onJumpToAppointments={(tab = 'all') => selectSection('appointments', tab)}
        />
      )}
      {activeSection === 'appointments' && (
        <AdminAppointments activeTab={activeTab} />
      )}
      {activeSection === 'care-team' && <AdminCareTeam activeTab={activeTab} />}
      {activeSection === 'content' && <AdminContent activeTab={activeTab} />}
      {activeSection === 'settings' && <AdminSettings activeTab={activeTab} />}
    </AdminLayout>
  );
}
