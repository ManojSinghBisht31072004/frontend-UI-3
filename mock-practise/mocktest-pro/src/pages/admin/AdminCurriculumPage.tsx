import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { WorkspaceLayout } from '@/components/WorkspaceLayout';
import { WorkspaceTabs } from '@/components/WorkspaceTabs';
import type { DifficultyLevel } from '@/types';

export const AdminCurriculumPage: React.FC = () => {
  const {
    subjects,
    chapters,
    topics,
    questions,
    tests,
    addSubject,
    toggleSubjectActive,
    addChapter,
    addTopic,
    createTest,
    toggleTestPublished,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'subjects' | 'tests'>('subjects');
  const [selectedSubjectId, setSelectedSubjectId] = useState(subjects[0]?.id ?? '');
  const [selectedChapterId, setSelectedChapterId] = useState('');

  // Dynamic creation forms
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectCode, setNewSubjectCode] = useState('');
  const [newSubjectDesc, setNewSubjectDesc] = useState('');

  const [newChapterName, setNewChapterName] = useState('');
  const [newChapterDesc, setNewChapterDesc] = useState('');
  const [newTopicName, setNewTopicName] = useState('');

  // Create test form
  const [testTitle, setTestTitle] = useState('');
  const [testSubjectId, setTestSubjectId] = useState(subjects[0]?.id ?? '');
  const [testDuration, setTestDuration] = useState(10);
  const [testDifficulty, setTestDifficulty] = useState<DifficultyLevel>('Intermediate');
  const [testRandomQ, setTestRandomQ] = useState(true);
  const [testRandomOpt, setTestRandomOpt] = useState(true);

  const subjectChapters = chapters.filter((c) => c.subjectId === selectedSubjectId);
  const activeChapterId = subjectChapters.some((c) => c.id === selectedChapterId)
    ? selectedChapterId
    : subjectChapters[0]?.id ?? '';
  const chapterTopics = topics.filter((t) => t.chapterId === activeChapterId);

  const handleCreateSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubjectName.trim() || !newSubjectCode.trim()) return;
    addSubject({
      name: newSubjectName,
      code: newSubjectCode,
      description: newSubjectDesc || `${newSubjectName} mock exam curriculum.`,
    });
    setNewSubjectName('');
    setNewSubjectCode('');
    setNewSubjectDesc('');
  };

  const handleCreateChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubjectId || !newChapterName.trim()) return;
    addChapter({
      subjectId: selectedSubjectId,
      name: newChapterName,
      description: newChapterDesc || 'Core chapter concepts and practice problems.',
    });
    setNewChapterName('');
    setNewChapterDesc('');
  };

  const handleCreateTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChapterId || !newTopicName.trim()) return;
    addTopic({ chapterId: activeChapterId, name: newTopicName });
    setNewTopicName('');
  };

  const handleCreateTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testTitle.trim() || !testSubjectId) return;
    const subQuestions = questions
      .filter((q) => q.subjectId === testSubjectId && q.isActive)
      .map((q) => q.id);
    if (subQuestions.length === 0) return;
    createTest({
      title: testTitle.trim(),
      subjectId: testSubjectId,
      description: `Administrator-configured timed mock test (${subQuestions.length} active questions).`,
      durationMinutes: Number(testDuration) || 10,
      difficulty: testDifficulty,
      randomizeQuestions: testRandomQ,
      randomizeOptions: testRandomOpt,
      isPremium: false,
      questionIds: subQuestions,
    });
    setTestTitle('');
  };

  return (
    <WorkspaceLayout
      title="Curriculum & Mock Tests"
      subtitle="Dynamically manage subjects, chapters, topics, and published exams without code changes."
    >
      <div className="space-y-6">
        <WorkspaceTabs
          tabs={[
            { id: 'subjects', label: 'Subjects, Chapters & Topics', count: subjects.length },
            { id: 'tests', label: 'Mock Tests', count: tests.length },
          ]}
          activeTab={activeTab}
          onChange={(id) => setActiveTab(id as 'subjects' | 'tests')}
        />

        {activeTab === 'subjects' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Column 1: Subjects */}
            <div className="lg:col-span-4 space-y-4">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 space-y-3">
                <h2 className="font-display text-sm font-semibold text-[#172033]">
                  Subjects ({subjects.length})
                </h2>
                <div className="space-y-2">
                  {subjects.map((sub) => {
                    const selected = sub.id === selectedSubjectId;
                    return (
                      <div
                        key={sub.id}
                        className={`rounded-lg border p-3 flex items-center justify-between gap-2 ${
                          selected
                            ? 'border-[#4F46E5] bg-indigo-50/70'
                            : 'border-[#E5E7EB] bg-[#F8FAFC]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSubjectId(sub.id);
                            setSelectedChapterId('');
                          }}
                          className="text-left flex-1 min-w-0 cursor-pointer"
                        >
                          <p className="text-sm font-semibold text-[#172033] truncate">
                            {sub.name}
                          </p>
                          <p className="font-mono text-[11px] text-slate-500">
                            {sub.code} · {sub.isActive ? 'Active' : 'Archived'}
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSubjectActive(sub.id)}
                          className="text-xs font-medium text-slate-600 hover:text-[#172033] cursor-pointer"
                        >
                          {sub.isActive ? 'Archive' : 'Restore'}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <form
                  onSubmit={handleCreateSubject}
                  className="pt-4 border-t border-[#E5E7EB] space-y-2.5"
                >
                  <p className="text-xs font-semibold text-slate-600">
                    Add New Subject
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newSubjectName}
                      onChange={(e) => setNewSubjectName(e.target.value)}
                      placeholder="Subject name"
                      className="flex-1 rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-sm"
                    />
                    <input
                      type="text"
                      value={newSubjectCode}
                      onChange={(e) => setNewSubjectCode(e.target.value)}
                      placeholder="Code"
                      maxLength={5}
                      className="w-20 rounded-lg border border-[#E5E7EB] px-2.5 py-1.5 text-sm font-mono uppercase"
                    />
                  </div>
                  <input
                    type="text"
                    value={newSubjectDesc}
                    onChange={(e) => setNewSubjectDesc(e.target.value)}
                    placeholder="Short description"
                    className="w-full rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#4F46E5] px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Create Subject
                  </button>
                </form>
              </div>
            </div>

            {/* Column 2 & 3: Chapters & Topics */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 space-y-4">
                <h2 className="font-display text-sm font-semibold text-[#172033]">
                  Chapters in{' '}
                  {subjects.find((s) => s.id === selectedSubjectId)?.name ?? 'Subject'}
                </h2>
                <div className="space-y-2">
                  {subjectChapters.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setSelectedChapterId(ch.id)}
                      className={`w-full rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                        ch.id === activeChapterId
                          ? 'border-[#4F46E5] bg-indigo-50/70'
                          : 'border-[#E5E7EB] bg-[#F8FAFC] hover:bg-slate-100'
                      }`}
                    >
                      <p className="text-sm font-medium text-[#172033]">{ch.name}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{ch.description}</p>
                    </button>
                  ))}
                  {subjectChapters.length === 0 && (
                    <p className="text-xs text-slate-500 py-4">
                      No chapters added yet. Create one below.
                    </p>
                  )}
                </div>

                <form
                  onSubmit={handleCreateChapter}
                  className="pt-4 border-t border-[#E5E7EB] space-y-2.5"
                >
                  <p className="text-xs font-semibold text-slate-600">Add Chapter</p>
                  <input
                    type="text"
                    value={newChapterName}
                    onChange={(e) => setNewChapterName(e.target.value)}
                    placeholder="Chapter title"
                    className="w-full rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-sm"
                  />
                  <input
                    type="text"
                    value={newChapterDesc}
                    onChange={(e) => setNewChapterDesc(e.target.value)}
                    placeholder="Chapter summary"
                    className="w-full rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#172033] hover:bg-slate-100 cursor-pointer"
                  >
                    + Add Chapter
                  </button>
                </form>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 space-y-4">
                <h2 className="font-display text-sm font-semibold text-[#172033]">
                  Topics in{' '}
                  {chapters.find((c) => c.id === activeChapterId)?.name ?? 'Chapter'}
                </h2>
                <div className="divide-y divide-[#E5E7EB]">
                  {chapterTopics.map((top) => (
                    <div key={top.id} className="py-2.5 flex items-center justify-between">
                      <span className="text-sm text-[#172033]">{top.name}</span>
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {questions.filter((q) => q.topicId === top.id).length} Qs
                      </span>
                    </div>
                  ))}
                  {chapterTopics.length === 0 && (
                    <p className="text-xs text-slate-500 py-4">
                      Select or create a chapter first, then add topics below.
                    </p>
                  )}
                </div>

                {activeChapterId && (
                  <form
                    onSubmit={handleCreateTopic}
                    className="pt-4 border-t border-[#E5E7EB] space-y-2.5"
                  >
                    <p className="text-xs font-semibold text-slate-600">Add Topic</p>
                    <input
                      type="text"
                      value={newTopicName}
                      onChange={(e) => setNewTopicName(e.target.value)}
                      placeholder="Topic title"
                      className="w-full rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-sm"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#172033] hover:bg-slate-100 cursor-pointer"
                    >
                      + Add Topic
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleCreateTest}
              className="lg:col-span-4 rounded-xl border border-[#E5E7EB] bg-white p-5 space-y-4 self-start"
            >
              <h2 className="font-display text-sm font-semibold text-[#172033]">
                Create Timed Mock Test
              </h2>
              <div>
                <label className="block text-xs font-medium text-slate-600">
                  Test Title
                </label>
                <input
                  type="text"
                  value={testTitle}
                  onChange={(e) => setTestTitle(e.target.value)}
                  placeholder="e.g. Midterm Physics Mock"
                  className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600">
                    Subject
                  </label>
                  <select
                    value={testSubjectId}
                    onChange={(e) => setTestSubjectId(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600">
                    Duration (min)
                  </label>
                  <input
                    type="number"
                    min={2}
                    max={180}
                    value={testDuration}
                    onChange={(e) => setTestDuration(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600">
                  Difficulty
                </label>
                <select
                  value={testDifficulty}
                  onChange={(e) =>
                    setTestDifficulty(e.target.value as DifficultyLevel)
                  }
                  className="mt-1 w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-sm"
                >
                  <option value="Foundation">Foundation</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Exam-Ready">Exam-Ready</option>
                </select>
              </div>
              <label className="flex items-center justify-between text-xs text-slate-700">
                <span>Randomize question order</span>
                <input
                  type="checkbox"
                  checked={testRandomQ}
                  onChange={(e) => setTestRandomQ(e.target.checked)}
                  className="accent-[#4F46E5]"
                />
              </label>
              <label className="flex items-center justify-between text-xs text-slate-700">
                <span>Randomize answer options</span>
                <input
                  type="checkbox"
                  checked={testRandomOpt}
                  onChange={(e) => setTestRandomOpt(e.target.checked)}
                  className="accent-[#4F46E5]"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 cursor-pointer"
              >
                Publish Mock Test
              </button>
            </form>

            <div className="lg:col-span-8 rounded-xl border border-[#E5E7EB] bg-white overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-xs font-semibold text-slate-500">
                    <th className="px-5 py-3.5">Test Title</th>
                    <th className="px-5 py-3.5">Subject</th>
                    <th className="px-5 py-3.5 text-right">Questions</th>
                    <th className="px-5 py-3.5 text-right">Duration</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] text-sm">
                  {tests.map((test) => {
                    const sub = subjects.find((s) => s.id === test.subjectId);
                    return (
                      <tr key={test.id}>
                        <td className="px-5 py-3.5 font-medium text-[#172033]">
                          {test.title}
                        </td>
                        <td className="px-5 py-3.5 text-slate-600">{sub?.name}</td>
                        <td className="px-5 py-3.5 text-right font-mono tabular-nums">
                          {test.questionIds.length}
                        </td>
                        <td className="px-5 py-3.5 text-right font-mono text-xs tabular-nums">
                          {test.durationMinutes}m
                        </td>
                        <td className="px-5 py-3.5 text-xs font-semibold">
                          <span
                            className={
                              test.isPublished ? 'text-[#16A34A]' : 'text-slate-400'
                            }
                          >
                            {test.isPublished ? 'Published' : 'Draft'}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => toggleTestPublished(test.id)}
                            className="text-xs font-medium text-[#4F46E5] hover:underline cursor-pointer"
                          >
                            {test.isPublished ? 'Unpublish' : 'Publish'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
};
