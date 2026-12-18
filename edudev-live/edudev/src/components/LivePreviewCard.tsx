import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Eye, Clock, Cpu, ArrowRight, Send, ThumbsUp, Heart, Lightbulb, Code2 } from 'lucide-react';
import { useAppState } from '@/hooks/useAppState';
import { LIVE_CODE_SNIPPET } from '@/data/lmsData';
import { UserRole } from '@/types/lms';
import { downloadTextAsFile } from '@/utils/downloadHelper';

interface LivePreviewCardProps {
  activeRole: UserRole;
}

export function LivePreviewCard({ activeRole }: LivePreviewCardProps) {
  const navigate = useNavigate();
  const { chatMessages, sendChatMessage, poll, votePoll, workbooks, students, homework } = useAppState();
  const [quickMsg, setQuickMsg] = useState('');
  const [reactionCount, setReactionCount] = useState({ thumbs: 28, heart: 41, idea: 19 });
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0) || 1;

  const handleDownloadGuide = () => {
    const wb = workbooks[0];
    downloadTextAsFile(wb.fileName, wb.title, [
      `Course: ${wb.courseTitle}`,
      `Pages: ${wb.pages}`,
      '',
      'Summary:',
      wb.summary,
      '',
      'Key Hooks Covered:',
      '1. useState(initialValue) — local reactive component state',
      '2. useEffect(() => { ... }, [deps]) — syncing external API data & cleanup',
      '3. Custom hooks — encapsulating reusable state and fetch logic',
    ]);
    setDownloadedNotice(true);
    setTimeout(() => setDownloadedNotice(false), 2600);
  };

  const handleSendQuick = (e: FormEvent) => {
    e.preventDefault();
    if (!quickMsg.trim()) return;
    const senderLabel =
      activeRole === 'tutor' ? 'Tutor: Maya' : activeRole === 'parent' ? 'Elena K. (Parent)' : 'Alex K.';
    sendChatMessage(senderLabel, activeRole === 'tutor' ? 'tutor' : 'student', quickMsg);
    setQuickMsg('');
  };

  const roleMeta = {
    student: {
      topic: 'Topic: React State & APIs',
      lesson: 'Lesson 5 of 12',
      cta: 'Open Student Portal',
      route: '/student',
    },
    parent: {
      topic: 'Parent Live Audit · Alex Kim (84%)',
      lesson: 'Attendance: 96% · Grade A+',
      cta: 'Open Parent Tracker',
      route: '/parent',
    },
    tutor: {
      topic: 'Host View · 1,540 Active Learners',
      lesson: `${homework.filter((h) => h.status === 'submitted').length} Homework Pending Review`,
      cta: 'Open Tutor / Admin Portal',
      route: '/tutor',
    },
  }[activeRole];

  return (
    <div
      id="live-preview"
      className="relative mx-auto w-full max-w-4xl rounded-[22px] border border-white/90 bg-white/95 p-3 sm:p-5 shadow-[0_20px_60px_-20px_rgba(79,70,229,0.22)]"
    >
      {/* Main live classroom frame */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-950">
        {/* Top bar badges inside preview */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 bg-slate-900/90 px-3 py-2.5 sm:px-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              LIVE
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-medium text-slate-200 tabular-nums">
              <Eye className="h-3 w-3 text-sky-400" />
              1,540 Watching
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-slate-800 shadow-xs">
              <Cpu className="h-3 w-3 text-indigo-600" />
              {roleMeta.topic}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-200 tabular-nums">
              <Clock className="h-3 w-3 text-amber-400" />
              {roleMeta.lesson}
            </span>
          </div>
        </div>

        {/* Split Webcam + Live Code Editor */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Tutor Webcam View */}
          <div className="relative md:col-span-5 bg-amber-50">
            <img
              src="/src/assets/images/tutor_maya_live_1797586205817.jpg"
              alt="Tutor Maya hosting React State & APIs live class"
              className="h-52 w-full object-cover object-top md:h-72"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent px-3 py-2.5 text-white">
              <p className="text-xs font-semibold">Tutor Maya Lin · Senior Full-Stack</p>
              <p className="text-[11px] text-slate-200">
                {activeRole === 'parent'
                  ? `Monitoring ${students[0].name} · Live Session Active`
                  : 'Sharing VS Code + Localhost Preview'}
              </p>
            </div>
          </div>

          {/* Live Code Editor View */}
          <div className="relative md:col-span-7 bg-[#0f172a] p-4 sm:p-5">
            <div className="mb-2.5 flex items-center justify-between text-[11px] text-slate-400">
              <span className="font-mono-code text-sky-300">LiveDashboard.tsx</span>
              <span>React 19 · TypeScript</span>
            </div>
            <pre className="overflow-x-auto font-mono-code text-[11px] sm:text-xs leading-relaxed text-slate-200">
              <code>{LIVE_CODE_SNIPPET}</code>
            </pre>

            {/* Floating reaction buttons matching screenshot */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setReactionCount((r) => ({ ...r, thumbs: r.thumbs + 1 }))}
                title="Code worked!"
                className="flex items-center gap-1 rounded-full bg-slate-800/90 px-2 py-1.5 text-xs text-amber-300 hover:bg-slate-700 cursor-pointer"
              >
                <ThumbsUp className="h-3.5 w-3.5" />
                <span className="tabular-nums text-[10px]">{reactionCount.thumbs}</span>
              </button>
              <button
                type="button"
                onClick={() => setReactionCount((r) => ({ ...r, heart: r.heart + 1 }))}
                title="Love this explanation"
                className="flex items-center gap-1 rounded-full bg-slate-800/90 px-2 py-1.5 text-xs text-rose-400 hover:bg-slate-700 cursor-pointer"
              >
                <Heart className="h-3.5 w-3.5" />
                <span className="tabular-nums text-[10px]">{reactionCount.heart}</span>
              </button>
              <button
                type="button"
                onClick={() => setReactionCount((r) => ({ ...r, idea: r.idea + 1 }))}
                title="Aha moment"
                className="flex items-center gap-1 rounded-full bg-slate-800/90 px-2 py-1.5 text-xs text-yellow-300 hover:bg-slate-700 cursor-pointer"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                <span className="tabular-nums text-[10px]">{reactionCount.idea}</span>
              </button>
              <span className="flex items-center justify-center rounded-full bg-slate-800/90 p-1.5 text-sky-400">
                <Code2 className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Overlay Row: Chat Feed + Workbook Pill + Live Poll */}
      <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-12">
        {/* Live Chat Feed */}
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 p-3 lg:col-span-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800">Live Class Chat</span>
            <span className="text-[11px] text-slate-500 tabular-nums">{chatMessages.length} messages</span>
          </div>
          <div className="max-h-28 space-y-1.5 overflow-y-auto pr-1 text-xs">
            {chatMessages.slice(-4).map((msg) => (
              <div key={msg.id} className="leading-snug">
                <span
                  className={`font-semibold ${
                    msg.role === 'tutor' ? 'text-indigo-700' : 'text-slate-900'
                  }`}
                >
                  {msg.sender}:{' '}
                </span>
                <span className="text-slate-600">{msg.text}</span>
              </div>
            ))}
          </div>
          <form onSubmit={handleSendQuick} className="mt-2.5 flex items-center gap-1.5">
            <input
              type="text"
              value={quickMsg}
              onChange={(e) => setQuickMsg(e.target.value)}
              placeholder="Ask Tutor Maya..."
              className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>

        {/* Workbook Download & Quick Portal CTA */}
        <div className="flex flex-col justify-between gap-2.5 rounded-xl border border-slate-200/80 bg-white p-3 lg:col-span-3">
          <div>
            <p className="text-[11px] font-semibold text-slate-400">Class Workbook</p>
            <button
              type="button"
              onClick={handleDownloadGuide}
              className="mt-1.5 flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs font-semibold text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/60 transition-colors cursor-pointer"
            >
              <span className="truncate">
                {downloadedNotice ? 'Downloaded Guide!' : 'React_Hooks_Guide.pdf'}
              </span>
              <Download className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => navigate(roleMeta.route)}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-2 text-xs font-semibold text-white hover:opacity-95 transition-opacity cursor-pointer"
          >
            <span>{roleMeta.cta}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Interactive Live Poll */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-3 lg:col-span-4">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-bold text-slate-900">{poll.question}</p>
            <span className="text-[11px] text-slate-500 tabular-nums">{totalVotes} votes</span>
          </div>
          <div className="space-y-2">
            {poll.options.map((option) => {
              const pct = Math.round((option.votes / totalVotes) * 100);
              const isSelected = poll.votedOptionId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => votePoll(option.id)}
                  className={`relative w-full overflow-hidden rounded-lg border px-3 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-indigo-500 bg-indigo-50/40'
                      : 'border-slate-200 bg-slate-50/60 hover:border-indigo-300'
                  }`}
                >
                  <div
                    className={`absolute inset-y-0 left-0 transition-transform duration-200 ${
                      option.id === 'yes' ? 'bg-indigo-500/15' : 'bg-amber-500/15'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                  <div className="relative flex items-center justify-between font-medium text-slate-800">
                    <span>
                      {option.label} {isSelected ? '✓' : ''}
                    </span>
                    <span className="font-semibold tabular-nums">{pct}%</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
