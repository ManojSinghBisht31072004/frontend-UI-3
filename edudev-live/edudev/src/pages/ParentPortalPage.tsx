import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  LayoutDashboard,
  GraduationCap,
  CreditCard,
  Settings,
  Download,
  TrendingUp,
  CalendarCheck,
  Award,
  Flame,
  CheckCircle2,
} from 'lucide-react';
import { PortalLayout, PortalSection } from '@/components/PortalLayout';
import { useAppState } from '@/hooks/useAppState';
import { downloadTextAsFile } from '@/utils/downloadHelper';

const PARENT_SECTIONS: PortalSection[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard,
    tabs: [
      { id: 'summary', label: 'Student Summary' },
      { id: 'reports', label: 'Progress Reports' },
    ],
  },
  {
    id: 'academics',
    label: 'Academics',
    icon: GraduationCap,
    tabs: [
      { id: 'attendance', label: 'Attendance Log' },
      { id: 'homework', label: 'Homework & Grades' },
    ],
  },
  {
    id: 'billing',
    label: 'Billing',
    icon: CreditCard,
    tabs: [
      { id: 'plan', label: 'Subscription & Plan' },
      { id: 'invoices', label: 'Stripe Invoices' },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    tabs: [
      { id: 'profile', label: 'Student Profile' },
      { id: 'notifications', label: 'Notifications' },
    ],
  },
];

interface ParentPortalPageProps {
  onOpenSearch: () => void;
  onOpenCheckout: (mode: 'trial' | 'pass') => void;
}

export function ParentPortalPage({ onOpenSearch, onOpenCheckout }: ParentPortalPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    students,
    attendance,
    homework,
    invoices,
    subscriptionActive,
    planName,
    cancelSubscription,
    updateStudentProfile,
  } = useAppState();

  const [sectionId, setSectionId] = useState(searchParams.get('section') || 'overview');
  const [tabId, setTabId] = useState(searchParams.get('tab') || 'summary');

  const student = students[0];
  const [profileForm, setProfileForm] = useState({
    name: student.name,
    email: student.email,
    yearGroup: student.yearGroup,
    parentName: student.parentName,
    parentEmail: student.parentEmail,
  });
  const [savedProfile, setSavedProfile] = useState(false);
  const [notifPrefs, setNotifPrefs] = useState({
    weeklyDigest: true,
    homeworkAlerts: true,
    liveClassReminders: true,
  });

  useEffect(() => {
    const s = searchParams.get('section');
    const t = searchParams.get('tab');
    if (s) setSectionId(s);
    if (t) setTabId(t);
  }, [searchParams]);

  const selectSection = (nextSection: string, defaultTab: string) => {
    setSectionId(nextSection);
    setTabId(defaultTab);
    setSearchParams({ section: nextSection, tab: defaultTab });
  };

  const selectTab = (nextTab: string) => {
    setTabId(nextTab);
    setSearchParams({ section: sectionId, tab: nextTab });
  };

  const studentHomework = homework.filter((h) => h.studentId === student.id);

  const handleDownloadReport = () => {
    downloadTextAsFile(
      `${student.name.toLowerCase().replace(/\s+/g, '-')}-progress-report.txt`,
      `Parent Progress Report — ${student.name}`,
      [
        `Cohort: ${student.yearGroup}`,
        `Learning Progress: ${student.progressPercent}%`,
        `Attendance Rate: ${student.attendanceRate}%`,
        `Current Homework Grade: ${student.currentGrade}`,
        `Weekly Streak: ${student.weeklyStreakDays} Days`,
        '',
        'Recent Assignments:',
        ...studentHomework.map(
          (h) => `- ${h.assignmentTitle} (${h.courseTitle}): ${h.status.toUpperCase()} ${h.grade ? `[Grade ${h.grade}]` : ''}`
        ),
      ]
    );
  };

  const handleProfileSave = (e: FormEvent) => {
    e.preventDefault();
    updateStudentProfile(profileForm);
    setSavedProfile(true);
    setTimeout(() => setSavedProfile(false), 2500);
  };

  return (
    <PortalLayout
      role="parent"
      portalTitle="Parent Tracker"
      userName={student.parentName}
      userSubtitle={`Parent of ${student.name}`}
      userAvatar="/images/avatar-parent-1.svg"
      sections={PARENT_SECTIONS}
      activeSectionId={sectionId}
      activeTabId={tabId}
      onSelectSection={selectSection}
      onSelectTab={selectTab}
      onOpenSearch={onOpenSearch}
    >
      {/* OVERVIEW -> STUDENT SUMMARY */}
      {sectionId === 'overview' && tabId === 'summary' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Learning Progress</span>
                <TrendingUp className="h-4 w-4 text-indigo-600" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">
                {student.progressPercent}%
              </p>
              <p className="mt-1 text-xs text-slate-500">On track for cohort goals</p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Attendance Rate</span>
                <CalendarCheck className="h-4 w-4 text-emerald-600" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">
                {student.attendanceRate}%
              </p>
              <p className="mt-1 text-xs text-slate-500">Live + replay verified</p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Homework Grade</span>
                <Award className="h-4 w-4 text-amber-500" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-slate-900">{student.currentGrade}</p>
              <p className="mt-1 text-xs text-slate-500">Latest tutor evaluation</p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>Weekly Streak</span>
                <Flame className="h-4 w-4 text-orange-500" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-slate-900 tabular-nums">
                {student.weeklyStreakDays} Days
              </p>
              <p className="mt-1 text-xs text-slate-500">Active this week</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Term Progress Summary for {student.name}
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Download an official summary of live attendance, quiz scores, and tutor feedback.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadReport}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer shrink-0"
            >
              <Download className="h-4 w-4" />
              Download Progress Report
            </button>
          </div>
        </div>
      )}

      {/* OVERVIEW -> PROGRESS REPORTS */}
      {sectionId === 'overview' && tabId === 'reports' && (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Monthly Progress Reports</h2>
              <p className="text-xs text-slate-500">Exportable parent summaries prepared by Tutor Maya Lin.</p>
            </div>
            <button
              type="button"
              onClick={handleDownloadReport}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Export December Report
            </button>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 text-xs text-slate-700 space-y-2">
            <p className="font-bold text-slate-900">Tutor Commentary · December 2026</p>
            <p>
              {student.name} consistently completes React and Node.js labs ahead of deadline, participates actively in live polls, and demonstrates clean TypeScript code structure.
            </p>
          </div>
        </div>
      )}

      {/* ACADEMICS -> ATTENDANCE LOG */}
      {sectionId === 'academics' && tabId === 'attendance' && (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Session</th>
                  <th className="px-4 py-3 font-semibold">Course</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold text-right">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attendance.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3 font-medium text-slate-700 tabular-nums">{rec.date}</td>
                    <td className="px-4 py-3 font-semibold text-slate-900">{rec.sessionTitle}</td>
                    <td className="px-4 py-3 text-slate-600">{rec.courseTitle}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-semibold ${
                          rec.status === 'Present'
                            ? 'bg-emerald-100 text-emerald-800'
                            : rec.status === 'Replay Watched'
                              ? 'bg-indigo-100 text-indigo-800'
                              : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {rec.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-mono-code text-slate-600 tabular-nums">
                      {rec.durationAttended}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ACADEMICS -> HOMEWORK & GRADES */}
      {sectionId === 'academics' && tabId === 'homework' && (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Assignment</th>
                  <th className="px-4 py-3 font-semibold">Course</th>
                  <th className="px-4 py-3 font-semibold">Due Date</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {studentHomework.map((hw) => (
                  <tr key={hw.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3 font-semibold text-slate-900">{hw.assignmentTitle}</td>
                    <td className="px-4 py-3 text-slate-600">{hw.courseTitle}</td>
                    <td className="px-4 py-3 text-slate-600 tabular-nums">{hw.dueDate}</td>
                    <td className="px-4 py-3 capitalize font-medium text-slate-700">{hw.status}</td>
                    <td className="px-4 py-3 font-bold text-emerald-700">{hw.grade || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* BILLING -> SUBSCRIPTION & PLAN */}
      {sectionId === 'billing' && tabId === 'plan' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 p-6 text-white shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-white/90">Stripe Parent Billing Portal</p>
                <h2 className="mt-1 text-xl font-extrabold">{planName}</h2>
                <p className="mt-1 text-xs text-white/90">
                  Status:{' '}
                  <span className="font-bold">
                    {subscriptionActive ? 'Active · Renews Jan 01, 2027' : 'Paused / Canceled'}
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onOpenCheckout('pass')}
                  className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-50 cursor-pointer"
                >
                  {subscriptionActive ? 'Update Payment Method' : 'Reactivate €/$49/mo'}
                </button>
                {subscriptionActive && (
                  <button
                    type="button"
                    onClick={cancelSubscription}
                    className="rounded-xl border border-white/50 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20 cursor-pointer"
                  >
                    Pause Plan
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BILLING -> STRIPE INVOICES */}
      {sectionId === 'billing' && tabId === 'invoices' && (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Invoice</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Plan</th>
                  <th className="px-4 py-3 font-semibold">Amount</th>
                  <th className="px-4 py-3 font-semibold text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/60">
                    <td className="px-4 py-3 font-mono-code font-semibold text-slate-900">{inv.id}</td>
                    <td className="px-4 py-3 text-slate-600 tabular-nums">{inv.date}</td>
                    <td className="px-4 py-3 text-slate-700">{inv.description}</td>
                    <td className="px-4 py-3 font-bold text-slate-900 tabular-nums">{inv.amount}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          downloadTextAsFile(`${inv.id}.txt`, `Stripe Invoice ${inv.id}`, [
                            `Date: ${inv.date}`,
                            `Description: ${inv.description}`,
                            `Amount: ${inv.amount}`,
                            `Card: **** ${inv.cardLast4}`,
                            `Status: ${inv.status}`,
                          ])
                        }
                        className="font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
                      >
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SETTINGS -> STUDENT PROFILE */}
      {sectionId === 'settings' && tabId === 'profile' && (
        <form
          onSubmit={handleProfileSave}
          className="max-w-xl space-y-4 rounded-2xl border border-slate-200/80 bg-white p-6"
        >
          <h2 className="text-base font-extrabold text-slate-900">Student Profile Settings</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold text-slate-700">
              Student Name
              <input
                required
                value={profileForm.name}
                onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Student Email
              <input
                required
                type="email"
                value={profileForm.email}
                onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Year Group / Cohort
              <input
                required
                value={profileForm.yearGroup}
                onChange={(e) => setProfileForm((p) => ({ ...p, yearGroup: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Parent Contact Email
              <input
                required
                type="email"
                value={profileForm.parentEmail}
                onChange={(e) => setProfileForm((p) => ({ ...p, parentEmail: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </label>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
            >
              Save Profile
            </button>
            {savedProfile && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                <CheckCircle2 className="h-4 w-4" />
                Saved locally
              </span>
            )}
          </div>
        </form>
      )}

      {/* SETTINGS -> NOTIFICATIONS */}
      {sectionId === 'settings' && tabId === 'notifications' && (
        <div className="max-w-xl space-y-3 rounded-2xl border border-slate-200/80 bg-white p-6">
          <h2 className="text-base font-extrabold text-slate-900">Parent Alert Preferences</h2>
          {[
            { key: 'weeklyDigest' as const, label: 'Weekly progress & attendance digest' },
            { key: 'homeworkAlerts' as const, label: 'Instant alert when homework is graded' },
            { key: 'liveClassReminders' as const, label: '15-minute live session reminders' },
          ].map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 text-xs font-semibold text-slate-800 cursor-pointer"
            >
              <span>{item.label}</span>
              <input
                type="checkbox"
                checked={notifPrefs[item.key]}
                onChange={(e) =>
                  setNotifPrefs((prev) => ({ ...prev, [item.key]: e.target.checked }))
                }
                className="h-4 w-4 accent-emerald-600"
              />
            </label>
          ))}
        </div>
      )}
    </PortalLayout>
  );
}
