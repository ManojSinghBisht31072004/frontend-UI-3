import { useEffect, useState, type FormEvent } from 'react';
import { Play, Pause, Volume2, VolumeX, Download, Send, Eye, CheckCircle2 } from 'lucide-react';
import { useAppState } from '@/hooks/useAppState';
import { LIVE_CODE_SNIPPET } from '@/data/lmsData';
import { LiveSession } from '@/types/lms';
import { downloadTextAsFile } from '@/utils/downloadHelper';

interface LiveClassroomPlayerProps {
  session: LiveSession;
  roleLabel?: 'student' | 'tutor';
}

export function LiveClassroomPlayer({ session, roleLabel = 'student' }: LiveClassroomPlayerProps) {
  const { chatMessages, sendChatMessage, poll, votePoll, workbooks } = useAppState();
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(42);
  const [chatInput, setChatInput] = useState('');
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : +(p + 0.5).toFixed(1)));
    }, 1000);
    return () => clearInterval(timer);
  }, [playing]);

  const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0) || 1;

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    sendChatMessage(
      roleLabel === 'tutor' ? 'Tutor: Maya' : 'Alex K.',
      roleLabel,
      chatInput
    );
    setChatInput('');
  };

  const handleWorkbookDownload = () => {
    const matched = workbooks.find((w) => w.fileName === session.workbookName) ?? workbooks[0];
    downloadTextAsFile(matched.fileName, matched.title, [
      `Session: ${session.topic}`,
      `Course: ${session.courseTitle}`,
      '',
      matched.summary,
    ]);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Simulated YouTube IFrame Stream Wrapper */}
      <div className="space-y-4 lg:col-span-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-4 py-2.5 text-xs text-slate-200">
            <div className="flex items-center gap-2">
              {session.status === 'live' ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-2.5 py-0.5 font-bold text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  LIVE
                </span>
              ) : (
                <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 font-semibold text-white">
                  REPLAY
                </span>
              )}
              <span className="font-semibold text-white">{session.topic}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400 tabular-nums">
              <span className="inline-flex items-center gap-1">
                <Eye className="h-3.5 w-3.5 text-sky-400" />
                {session.viewers || 890}
              </span>
              <span>{session.lessonProgress}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="relative md:col-span-5 bg-amber-50">
              <img
                src={session.tutorAvatar}
                alt={session.tutorName}
                className="h-56 w-full object-cover md:h-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 to-transparent p-3 text-white">
                <p className="text-xs font-semibold">{session.tutorName}</p>
                <p className="text-[11px] text-slate-300">
                  {playing ? 'Streaming YouTube IFrame Sandbox' : 'Playback Paused'}
                </p>
              </div>
            </div>
            <div className="md:col-span-7 bg-[#0f172a] p-4 sm:p-5">
              <div className="mb-2 flex items-center justify-between text-[11px] text-slate-400">
                <span className="font-mono-code text-sky-300">src/components/LiveDashboard.tsx</span>
                <span>{session.courseTitle}</span>
              </div>
              <pre className="overflow-x-auto font-mono-code text-xs leading-relaxed text-slate-200">
                <code>{LIVE_CODE_SNIPPET}</code>
              </pre>
            </div>
          </div>

          {/* Player Controls Bar */}
          <div className="flex flex-wrap items-center gap-3 border-t border-slate-800 bg-slate-900 px-4 py-3 text-xs text-slate-200">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 cursor-pointer"
              aria-label={playing ? 'Pause stream' : 'Play stream'}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>

            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              aria-label="Lesson playback timeline"
              className="h-1.5 flex-1 accent-indigo-500 cursor-pointer"
            />

            <span className="font-mono-code text-[11px] text-slate-300 tabular-nums">
              {Math.round((progress / 100) * 58)}:00 / {session.duration}
            </span>

            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Workbook Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <div>
            <p className="text-sm font-bold text-slate-900">{session.workbookName}</p>
            <p className="text-xs text-slate-500">
              Companion PDF worksheet & code checklist for {session.topic}
            </p>
          </div>
          <button
            type="button"
            onClick={handleWorkbookDownload}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 cursor-pointer"
          >
            {downloaded ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Downloaded
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Download Workbook
              </>
            )}
          </button>
        </div>
      </div>

      {/* Right: Live Poll + Live Chat */}
      <div className="space-y-4 lg:col-span-4">
        {/* Live Poll */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Live Class Poll</h3>
            <span className="text-xs text-slate-500 tabular-nums">{totalVotes} votes</span>
          </div>
          <p className="mb-3 text-xs font-medium text-slate-700">{poll.question}</p>
          <div className="space-y-2">
            {poll.options.map((opt) => {
              const pct = Math.round((opt.votes / totalVotes) * 100);
              const selected = poll.votedOptionId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => votePoll(opt.id)}
                  className={`relative w-full overflow-hidden rounded-xl border px-3 py-2 text-left text-xs cursor-pointer ${
                    selected
                      ? 'border-indigo-500 bg-indigo-50/40'
                      : 'border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  <div
                    className="absolute inset-y-0 left-0 bg-indigo-500/15"
                    style={{ width: `${pct}%` }}
                  />
                  <div className="relative flex items-center justify-between font-semibold text-slate-800">
                    <span>
                      {opt.label} {selected ? '✓' : ''}
                    </span>
                    <span className="tabular-nums">{pct}%</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Chat */}
        <div className="flex h-80 flex-col rounded-2xl border border-slate-200 bg-white p-4">
          <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-sm font-bold text-slate-900">Classroom Chat</h3>
            <span className="text-xs text-slate-500 tabular-nums">{chatMessages.length}</span>
          </div>
          <div className="flex-1 space-y-2.5 overflow-y-auto pr-1 text-xs">
            {chatMessages.map((msg) => (
              <div key={msg.id} className="rounded-xl bg-slate-50 px-3 py-2">
                <div className="flex items-center justify-between">
                  <span
                    className={`font-bold ${
                      msg.role === 'tutor' ? 'text-indigo-700' : 'text-slate-900'
                    }`}
                  >
                    {msg.sender}
                  </span>
                  <span className="text-[10px] text-slate-400 tabular-nums">{msg.time}</span>
                </div>
                <p className="mt-0.5 text-slate-600">{msg.text}</p>
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} className="mt-3 flex items-center gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Write a class message..."
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send chat message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
