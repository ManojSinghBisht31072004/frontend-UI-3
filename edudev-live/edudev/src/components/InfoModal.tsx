import { X } from 'lucide-react';
import { APP_CONFIG } from '@/config';

export type InfoModalTopic = 'about' | 'support' | 'privacy' | 'terms' | 'mobile' | null;

interface InfoModalProps {
  topic: InfoModalTopic;
  onClose: () => void;
}

const TOPIC_CONTENT: Record<Exclude<InfoModalTopic, null>, { title: string; body: string[] }> = {
  about: {
    title: 'About EduDev Live',
    body: [
      'EduDev Live pairs live small-group coding workshops with an interactive full-stack LMS built for students, parents, and technical tutors.',
      'Learners build real projects in React, Next.js, Node.js, Laravel, and PostgreSQL with instant feedback, recorded replays, and downloadable workbooks.',
      APP_CONFIG.prototypeNotice,
    ],
  },
  support: {
    title: 'Student & Parent Support',
    body: [
      'Need help with a live class link, homework submission, or billing invoice? Tutors respond to class questions within 4 hours during cohort days.',
      'Demo Contact: support@edudev-live.demo · Live Office Hours: Mon–Fri 4:00 PM – 8:00 PM.',
    ],
  },
  privacy: {
    title: 'Privacy Overview',
    body: [
      'This interactive prototype stores your demo changes (submitted homework, quiz scores, chat messages, and mock billing state) strictly in your browser localStorage.',
      'No personal payment card numbers or student records are transmitted to external servers.',
    ],
  },
  terms: {
    title: 'Terms of Use',
    body: [
      'Monthly Live Pass includes access to weekly live cohort sessions, recorded class replays, PDF workbooks, and tutor-graded assignments.',
      'Subscriptions can be paused or canceled anytime from the Parent Billing Portal.',
    ],
  },
  mobile: {
    title: 'EduDev Live Mobile Companion',
    body: [
      'Watch recorded replays, receive upcoming live class reminders, and review parent progress reports on iOS and Android.',
      'The mobile companion app syncs automatically with your web portal progress.',
    ],
  },
};

export function InfoModal({ topic, onClose }: InfoModalProps) {
  if (!topic) return null;
  const content = TOPIC_CONTENT[topic];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base font-bold text-slate-900">{content.title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
          {content.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
