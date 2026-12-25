import { useState } from 'react';
import { ActivityDetailModal } from './components/ActivityDetailModal';
import { AppShell } from './components/AppShell';
import { PhotoLightbox } from './components/PhotoLightbox';
import { useCareStore } from './hooks/useCareStore';
import { CareResidentsPage } from './pages/CareResidentsPage';
import { DailyWorkspacePage } from './pages/DailyWorkspacePage';
import { LandingPage } from './pages/LandingPage';
import { OverviewPage } from './pages/OverviewPage';
import { SettingsPage } from './pages/SettingsPage';
import { TeamMediaPage } from './pages/TeamMediaPage';
import {
  ActivityMedia,
  ActivityRecord,
  AppSection,
  CareTab,
  SettingsTab,
  TeamTab,
  TimeRange,
  WorkspaceTab,
} from './types/care';

export default function App() {
  const [inApp, setInApp] = useState(false);
  const [activeSection, setActiveSection] = useState<AppSection>('overview');
  const [careTab, setCareTab] = useState<CareTab>('timeline');
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTab>('log');
  const [teamTab, setTeamTab] = useState<TeamTab>('directory');
  const [settingsTab, setSettingsTab] = useState<SettingsTab>('facility');
  const [timeRange, setTimeRange] = useState<TimeRange>('7d');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedActivity, setSelectedActivity] = useState<ActivityRecord | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<ActivityMedia | null>(null);

  const store = useCareStore();

  const handleNavigate = (
    section: AppSection,
    nextCareTab?: CareTab,
    nextTeamTab?: TeamTab
  ) => {
    setActiveSection(section);
    if (nextCareTab) setCareTab(nextCareTab);
    if (nextTeamTab) setTeamTab(nextTeamTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!inApp) {
    return (
      <LandingPage
        onOpenDashboard={() => {
          setInApp(true);
          setActiveSection('overview');
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }}
      />
    );
  }

  return (
    <>
      <AppShell
        activeSection={activeSection}
        onSelectSection={(section) => handleNavigate(section)}
        onReturnHome={() => {
          setInApp(false);
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }}
        residents={store.residents}
        selectedResidentId={store.selectedResidentId}
        onSelectResident={store.setSelectedResidentId}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        timeRange={timeRange}
        onTimeRangeChange={setTimeRange}
        draftCount={store.draftActivities.length}
        facilityName={store.settings.facilityName}
      >
        {activeSection === 'overview' ? (
          <OverviewPage
            resident={store.selectedResident}
            activities={store.publishedActivities}
            timeRange={timeRange}
            onSelectPhoto={setSelectedPhoto}
            onViewActivity={setSelectedActivity}
            onNavigate={handleNavigate}
          />
        ) : null}

        {activeSection === 'care' ? (
          <CareResidentsPage
            activeTab={careTab}
            onTabChange={setCareTab}
            residents={store.residents}
            selectedResidentId={store.selectedResidentId}
            onSelectResident={store.setSelectedResidentId}
            activities={store.publishedActivities}
            searchQuery={searchQuery}
            timeRange={timeRange}
            onViewActivity={setSelectedActivity}
            onSelectPhoto={setSelectedPhoto}
            onResolveAttention={store.resolveAttention}
            onGoLogUpdate={() => {
              setActiveSection('workspace');
              setWorkspaceTab('log');
            }}
          />
        ) : null}

        {activeSection === 'workspace' ? (
          <DailyWorkspacePage
            activeTab={workspaceTab}
            onTabChange={setWorkspaceTab}
            residents={store.residents}
            defaultResidentId={store.selectedResidentId}
            publishedCount={store.publishedActivities.length}
            drafts={store.draftActivities}
            onAddActivity={store.addActivity}
            onPublishDraft={store.publishDraft}
            onDeleteDraft={store.deleteActivity}
          />
        ) : null}

        {activeSection === 'team' ? (
          <TeamMediaPage
            activeTab={teamTab}
            onTabChange={setTeamTab}
            onSelectPhoto={setSelectedPhoto}
          />
        ) : null}

        {activeSection === 'settings' ? (
          <SettingsPage
            activeTab={settingsTab}
            onTabChange={setSettingsTab}
            settings={store.settings}
            activities={store.activities}
            onUpdateSettings={store.updateSettings}
            onResetAll={store.resetAllData}
          />
        ) : null}
      </AppShell>

      <ActivityDetailModal
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
        onResolve={store.resolveAttention}
        onDelete={store.deleteActivity}
      />

      <PhotoLightbox
        media={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />
    </>
  );
}
