import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import { LandingPage } from '@/pages/LandingPage';
import { StudentDashboardPage } from '@/pages/student/StudentDashboardPage';
import { PracticeTestsPage } from '@/pages/student/PracticeTestsPage';
import { AttemptHistoryPage } from '@/pages/student/AttemptHistoryPage';
import { StudentBillingPage } from '@/pages/student/StudentBillingPage';
import { StudentSettingsPage } from '@/pages/student/StudentSettingsPage';
import { TestInstructionsPage } from '@/pages/exam/TestInstructionsPage';
import { LiveTestPage } from '@/pages/exam/LiveTestPage';
import { TestResultsPage } from '@/pages/exam/TestResultsPage';
import { TeacherDashboardPage } from '@/pages/teacher/TeacherDashboardPage';
import { TeacherQuestionBankPage } from '@/pages/teacher/TeacherQuestionBankPage';
import { TeacherPerformancePage } from '@/pages/teacher/TeacherPerformancePage';
import { TeacherSettingsPage } from '@/pages/teacher/TeacherSettingsPage';
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage';
import { AdminCurriculumPage } from '@/pages/admin/AdminCurriculumPage';
import { AdminUsersPage } from '@/pages/admin/AdminUsersPage';
import { AdminBillingReportsPage } from '@/pages/admin/AdminBillingReportsPage';
import { AdminSettingsPage } from '@/pages/admin/AdminSettingsPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          {/* Student Routes */}
          <Route path="/student" element={<StudentDashboardPage />} />
          <Route path="/student/practice" element={<PracticeTestsPage />} />
          <Route path="/student/history" element={<AttemptHistoryPage />} />
          <Route path="/student/billing" element={<StudentBillingPage />} />
          <Route path="/student/settings" element={<StudentSettingsPage />} />

          {/* Dedicated Timed Examination Flow */}
          <Route path="/test/:testId/instructions" element={<TestInstructionsPage />} />
          <Route path="/test/:testId/live" element={<LiveTestPage />} />
          <Route path="/test/:testId/results/:attemptId" element={<TestResultsPage />} />

          {/* Teacher Routes */}
          <Route path="/teacher" element={<TeacherDashboardPage />} />
          <Route path="/teacher/questions" element={<TeacherQuestionBankPage />} />
          <Route path="/teacher/performance" element={<TeacherPerformancePage />} />
          <Route path="/teacher/settings" element={<TeacherSettingsPage />} />

          {/* Administrator Routes */}
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/curriculum" element={<AdminCurriculumPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/billing" element={<AdminBillingReportsPage />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
