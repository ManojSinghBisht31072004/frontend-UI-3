import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Search, Shuffle } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { WorkspaceLayout } from '@/components/WorkspaceLayout';
import { WorkspaceTabs } from '@/components/WorkspaceTabs';

export const PracticeTestsPage: React.FC = () => {
  const navigate = useNavigate();
  const { subjects, chapters, topics, questions, tests, startTopicPractice } = useApp();

  const [activeTab, setActiveTab] = useState<'explorer' | 'catalog'>('explorer');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    subjects.find((s) => s.isActive)?.id ?? ''
  );
  const [selectedChapterId, setSelectedChapterId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');

  const activeSubjects = subjects.filter((s) => s.isActive);
  const subjectChapters = chapters.filter((c) => c.subjectId === selectedSubjectId);
  const activeChapterId =
    subjectChapters.some((c) => c.id === selectedChapterId)
      ? selectedChapterId
      : subjectChapters[0]?.id ?? '';

  const chapterTopics = topics.filter((t) => t.chapterId === activeChapterId);

  const filteredTests = tests.filter((t) => {
    if (!t.isPublished) return false;
    if (subjectFilter !== 'all' && t.subjectId !== subjectFilter) return false;
    if (
      searchQuery.trim() &&
      !t.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !t.description.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const handleStartTopic = (topicId: string) => {
    const testId = startTopicPractice(topicId);
    if (testId) {
      navigate(`/test/${testId}/instructions`);
    }
  };

  return (
    <WorkspaceLayout
      title="Practice & Mock Tests"
      subtitle="Explore subjects by chapter and topic, or launch a timed mock exam."
    >
      <div className="space-y-6">
        <WorkspaceTabs
          tabs={[
            { id: 'explorer', label: 'Subject Explorer', count: activeSubjects.length },
            { id: 'catalog', label: 'All Timed Mock Tests', count: filteredTests.length },
          ]}
          activeTab={activeTab}
          onChange={(id) => setActiveTab(id as 'explorer' | 'catalog')}
        />

        {activeTab === 'explorer' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Step 1: Subject List */}
            <div className="lg:col-span-4 rounded-xl border border-[#E5E7EB] bg-white p-4 space-y-2">
              <p className="px-2 py-1 text-xs font-semibold text-slate-500">
                1. Choose Subject
              </p>
              {activeSubjects.map((sub) => {
                const isSelected = sub.id === selectedSubjectId;
                const qCount = questions.filter(
                  (q) => q.subjectId === sub.id && q.isActive
                ).length;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      setSelectedSubjectId(sub.id);
                      setSelectedChapterId('');
                    }}
                    className={`w-full rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#4F46E5] bg-indigo-50/70'
                        : 'border-transparent hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-[#172033]">
                        {sub.name}
                      </span>
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {qCount} Qs
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                      {sub.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Step 2 & 3: Chapters & Topics + Subject Mock Tests */}
            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
                <p className="text-xs font-semibold text-slate-500">
                  2. Select Chapter
                </p>
                {subjectChapters.length === 0 ? (
                  <p className="mt-4 text-sm text-slate-500">
                    No chapters defined for this subject yet.
                  </p>
                ) : (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {subjectChapters.map((ch) => {
                      const active = ch.id === activeChapterId;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => setSelectedChapterId(ch.id)}
                          className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'border-[#4F46E5] bg-[#4F46E5] text-white'
                              : 'border-[#E5E7EB] bg-[#F8FAFC] text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {ch.name}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="mt-6 pt-5 border-t border-[#E5E7EB]">
                  <p className="text-xs font-semibold text-slate-500">
                    3. Topics in Chapter
                  </p>
                  {chapterTopics.length === 0 ? (
                    <p className="mt-3 text-sm text-slate-500">
                      No topics created inside this chapter yet.
                    </p>
                  ) : (
                    <div className="mt-3 divide-y divide-[#E5E7EB]">
                      {chapterTopics.map((topic) => {
                        const topicQs = questions.filter(
                          (q) => q.topicId === topic.id && q.isActive
                        ).length;
                        return (
                          <div
                            key={topic.id}
                            className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                          >
                            <div>
                              <p className="text-sm font-medium text-[#172033]">
                                {topic.name}
                              </p>
                              <p className="text-xs text-slate-500 tabular-nums">
                                {topicQs} active practice {topicQs === 1 ? 'question' : 'questions'}
                              </p>
                            </div>
                            <button
                              type="button"
                              disabled={topicQs === 0}
                              onClick={() => handleStartTopic(topic.id)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-500 transition-colors whitespace-nowrap cursor-pointer"
                            >
                              Practice Topic
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Available Subject Mock Tests */}
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
                <h3 className="font-display text-base font-semibold text-[#172033]">
                  Timed Mock Tests for{' '}
                  {subjects.find((s) => s.id === selectedSubjectId)?.name}
                </h3>
                <div className="mt-4 space-y-3">
                  {tests
                    .filter((t) => t.isPublished && t.subjectId === selectedSubjectId)
                    .map((test) => (
                      <div
                        key={test.id}
                        className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#172033]">
                            {test.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-600">{test.description}</p>
                          <p className="mt-2 text-xs text-slate-500 tabular-nums">
                            {test.questionIds.length} questions · {test.durationMinutes} min ·{' '}
                            {test.difficulty}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigate(`/test/${test.id}/instructions`)}
                          className="rounded-lg bg-[#4F46E5] px-4 py-2 text-xs font-medium text-white hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Start Mock Test
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search mock tests by title or topic..."
                  className="w-full rounded-lg border border-[#E5E7EB] bg-white pl-9 pr-4 py-2 text-sm text-[#172033] placeholder:text-slate-400 focus:border-[#4F46E5] focus:outline-none"
                />
              </div>
              <select
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm text-[#172033] focus:border-[#4F46E5] focus:outline-none"
              >
                <option value="all">All Subjects</option>
                {activeSubjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            {filteredTests.length === 0 ? (
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-10 text-center text-sm text-slate-500">
                No mock tests match your current search criteria.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredTests.map((test) => {
                  const sub = subjects.find((s) => s.id === test.subjectId);
                  return (
                    <div
                      key={test.id}
                      className="rounded-xl border border-[#E5E7EB] bg-white p-5 flex flex-col justify-between"
                    >
                      <div>
                        <p className="text-xs font-medium text-[#4F46E5]">
                          {sub?.name ?? 'General'} · {test.difficulty}
                        </p>
                        <h3 className="mt-1.5 font-display text-base font-semibold text-[#172033]">
                          {test.title}
                        </h3>
                        <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                          {test.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#E5E7EB] space-y-3">
                        <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                          <span className="inline-flex items-center gap-1">
                            <BookOpen className="h-3.5 w-3.5" />
                            {test.questionIds.length} Qs
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {test.durationMinutes} min
                          </span>
                          {test.randomizeQuestions && (
                            <span className="inline-flex items-center gap-1">
                              <Shuffle className="h-3.5 w-3.5" />
                              Randomized
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => navigate(`/test/${test.id}/instructions`)}
                          className="w-full rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors cursor-pointer"
                        >
                          View Instructions & Start
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
};
