import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { cmsPostTypes } from '@/data/cmsSchema';
import { projects } from '@/data/projects';
import { people } from '@/data/people';
import { collaborators } from '@/data/collaborators';
import { siteContent } from '@/data/siteContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

type SubTab = 'schema' | 'records' | 'mapping';

const SUB_TABS: { id: SubTab; label: string }[] = [
  { id: 'schema', label: 'Field Schema' },
  { id: 'records', label: 'Sample Records' },
  { id: 'mapping', label: 'WordPress Mapping' },
];

export function CmsStructurePage() {
  useDocumentTitle('WordPress Content Structure — 4th Watch Productions');

  const [selectedId, setSelectedId] = useState(cmsPostTypes[0].id);
  const [activeTab, setActiveTab] = useState<SubTab>('schema');

  const activeType =
    cmsPostTypes.find((entry) => entry.id === selectedId) || cmsPostTypes[0];

  const handleSelectSection = (id: string) => {
    setSelectedId(id);
    setActiveTab('schema');
  };

  return (
    <div className="bg-paper text-obsidian pt-28 md:pt-36 pb-24">
      <div className="mx-auto max-w-editorial px-6 md:px-12 lg:px-16 space-y-12">
        <div className="border-b border-obsidian/15 pb-10 space-y-4 max-w-3xl">
          <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-bronze-dark">
            CMS-Ready Architecture
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.04]">
            WordPress Content Model.
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-obsidian/70">
            This React prototype organizes all copy, portfolios, people, and partner records so they map cleanly to WordPress Custom Post Types, taxonomies, and editable fields. This prototype itself runs on static TypeScript data files rather than a live WordPress backend.
          </p>
        </div>

        {/* Streamlined 4-item sidebar + horizontal sub-tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <aside className="lg:col-span-3 space-y-2 border-b lg:border-b-0 lg:border-r border-obsidian/15 pb-6 lg:pb-0 lg:pr-8">
            <p className="pb-3 text-[11px] font-medium tracking-[0.22em] uppercase text-obsidian/50">
              Content Types
            </p>
            <nav aria-label="Content model sections" className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible">
              {cmsPostTypes.map((section) => {
                const isActive = section.id === activeType.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleSelectSection(section.id)}
                    className={`flex items-baseline justify-between gap-4 px-4 py-3 text-left transition-colors whitespace-nowrap shrink-0 lg:w-full border ${
                      isActive
                        ? 'bg-obsidian text-ivory border-obsidian'
                        : 'bg-transparent text-obsidian/75 border-transparent hover:bg-ivory hover:text-obsidian'
                    }`}
                  >
                    <span className="text-sm font-medium">{section.title}</span>
                    <span
                      className={`hidden sm:inline text-[10px] tracking-[0.16em] uppercase tabular-figures ${
                        isActive ? 'text-bronze' : 'text-obsidian/45'
                      }`}
                    >
                      {section.fields.length} fields
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>

          <main className="lg:col-span-9 space-y-8 min-w-0">
            <div className="space-y-2">
              <p className="text-[11px] tracking-[0.2em] uppercase text-bronze-dark tabular-figures">
                {activeType.postType} · {activeType.sampleCountLabel}
              </p>
              <h2 className="font-serif text-4xl font-normal text-obsidian">
                {activeType.title}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-obsidian/72">
                {activeType.summary}
              </p>
            </div>

            {/* Horizontal side-by-side sub-tabs */}
            <div
              role="tablist"
              aria-label={`${activeType.title} views`}
              className="flex items-center gap-8 border-b border-obsidian/15 overflow-x-auto"
            >
              {SUB_TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative whitespace-nowrap shrink-0 pb-3 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                      active ? 'text-obsidian' : 'text-obsidian/50 hover:text-obsidian'
                    }`}
                  >
                    {tab.label}
                    <span
                      className={`absolute inset-x-0 bottom-0 h-[2px] bg-bronze transition-opacity ${
                        active ? 'opacity-100' : 'opacity-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Tab 1: Field Schema */}
            {activeTab === 'schema' && (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-obsidian/15 text-[11px] tracking-[0.18em] uppercase text-obsidian/55">
                      <th className="py-3 pr-5 font-medium">Field</th>
                      <th className="py-3 pr-5 font-medium">WP / ACF Key</th>
                      <th className="py-3 pr-5 font-medium">Type</th>
                      <th className="py-3 pr-5 font-medium">Required</th>
                      <th className="py-3 font-medium">Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeType.fields.map((field) => (
                      <tr key={field.name} className="border-b border-obsidian/12 align-top">
                        <td className="py-4 pr-5 text-sm font-medium text-obsidian whitespace-nowrap">
                          {field.name}
                        </td>
                        <td className="py-4 pr-5 font-mono text-xs text-bronze-dark whitespace-nowrap">
                          {field.wpKey}
                        </td>
                        <td className="py-4 pr-5 text-xs text-obsidian/70 whitespace-nowrap">
                          {field.type}
                        </td>
                        <td className="py-4 pr-5 text-xs text-obsidian/70">
                          {field.required ? 'Yes' : 'Optional'}
                        </td>
                        <td className="py-4 text-sm text-obsidian/70 leading-relaxed">
                          {field.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Tab 2: Live Sample Records */}
            {activeTab === 'records' && (
              <div className="overflow-x-auto">
                {activeType.id === 'projects' && (
                  <table className="w-full min-w-[560px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-obsidian/15 text-[11px] tracking-[0.18em] uppercase text-obsidian/55">
                        <th className="py-3 pr-5 font-medium">Title</th>
                        <th className="py-3 pr-5 font-medium">Category</th>
                        <th className="py-3 pr-5 font-medium">Year</th>
                        <th className="py-3 pr-5 font-medium">Credits</th>
                        <th className="py-3 text-right font-medium">Preview</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projects.map((p) => (
                        <tr key={p.id} className="border-b border-obsidian/12">
                          <td className="py-4 pr-5 font-serif text-xl">{p.title}</td>
                          <td className="py-4 pr-5 text-xs uppercase tracking-[0.14em] text-bronze-dark">
                            {p.category}
                          </td>
                          <td className="py-4 pr-5 text-sm tabular-figures text-obsidian/70">
                            {p.year}
                          </td>
                          <td className="py-4 pr-5 text-sm tabular-figures text-obsidian/70">
                            {p.credits.length} linked
                          </td>
                          <td className="py-4 text-right">
                            <Link
                              to={`/work/${p.slug}`}
                              className="inline-flex items-center gap-1 text-[11px] tracking-[0.18em] uppercase hover:text-bronze-dark"
                            >
                              Open <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeType.id === 'people' && (
                  <table className="w-full min-w-[560px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-obsidian/15 text-[11px] tracking-[0.18em] uppercase text-obsidian/55">
                        <th className="py-3 pr-5 font-medium">Name</th>
                        <th className="py-3 pr-5 font-medium">Role</th>
                        <th className="py-3 pr-5 font-medium">Projects</th>
                        <th className="py-3 text-right font-medium">Preview</th>
                      </tr>
                    </thead>
                    <tbody>
                      {people.map((person) => (
                        <tr key={person.id} className="border-b border-obsidian/12">
                          <td className="py-4 pr-5 font-serif text-xl">{person.name}</td>
                          <td className="py-4 pr-5 text-xs uppercase tracking-[0.14em] text-bronze-dark">
                            {person.role}
                          </td>
                          <td className="py-4 pr-5 text-sm tabular-figures text-obsidian/70">
                            {person.selectedProjectSlugs.length} associated
                          </td>
                          <td className="py-4 text-right">
                            <Link
                              to={`/people/${person.slug}`}
                              className="inline-flex items-center gap-1 text-[11px] tracking-[0.18em] uppercase hover:text-bronze-dark"
                            >
                              Open <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeType.id === 'collaborators' && (
                  <table className="w-full min-w-[560px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-obsidian/15 text-[11px] tracking-[0.18em] uppercase text-obsidian/55">
                        <th className="py-3 pr-5 font-medium">Partner Slot</th>
                        <th className="py-3 pr-5 font-medium">Discipline</th>
                        <th className="py-3 pr-5 font-medium">Project Link</th>
                        <th className="py-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {collaborators.map((partner) => (
                        <tr key={partner.id} className="border-b border-obsidian/12">
                          <td className="py-4 pr-5 font-serif text-xl">{partner.name}</td>
                          <td className="py-4 pr-5 text-sm text-obsidian/70">
                            {partner.discipline}
                          </td>
                          <td className="py-4 pr-5 text-xs text-bronze-dark">
                            {partner.associatedProjectSlug ? (
                              <Link
                                to={`/work/${partner.associatedProjectSlug}`}
                                className="underline underline-offset-4 hover:text-obsidian"
                              >
                                View project
                              </Link>
                            ) : (
                              'Unassigned'
                            )}
                          </td>
                          <td className="py-4 text-xs text-obsidian/55">Placeholder</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeType.id === 'site-content' && (
                  <div className="divide-y divide-obsidian/12 border-t border-b border-obsidian/12">
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <span className="text-xs uppercase tracking-[0.16em] text-obsidian/55">Hero Headline</span>
                      <span className="sm:col-span-2 font-serif text-2xl">
                        {siteContent.hero.headlineLines.join(' ')}
                      </span>
                    </div>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <span className="text-xs uppercase tracking-[0.16em] text-obsidian/55">Intro Headline</span>
                      <span className="sm:col-span-2 text-sm">{siteContent.intro.headline}</span>
                    </div>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <span className="text-xs uppercase tracking-[0.16em] text-obsidian/55">About Headline</span>
                      <span className="sm:col-span-2 text-sm">{siteContent.aboutSection.headline}</span>
                    </div>
                    <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <span className="text-xs uppercase tracking-[0.16em] text-obsidian/55">Contact Headline</span>
                      <span className="sm:col-span-2 text-sm">{siteContent.contactSection.headline}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: WordPress Mapping */}
            {activeTab === 'mapping' && (
              <div className="space-y-6 bg-ivory p-6 sm:p-8 border border-obsidian/12">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-b border-obsidian/12 pb-6">
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-obsidian/55">
                      Custom Post Type
                    </p>
                    <p className="mt-1 font-mono text-sm text-obsidian">{activeType.postType}</p>
                  </div>
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-obsidian/55">
                      Taxonomy
                    </p>
                    <p className="mt-1 font-mono text-sm text-obsidian">{activeType.taxonomy}</p>
                  </div>
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-obsidian/55">
                      REST Endpoint
                    </p>
                    <p className="mt-1 font-mono text-xs text-bronze-dark break-all">
                      {activeType.restEndpoint}
                    </p>
                  </div>
                </div>
                <div className="space-y-2 text-sm leading-relaxed text-obsidian/75">
                  <p>
                    In a headless or classic WordPress build, set <code className="font-mono text-xs bg-paper px-1.5 py-0.5">VITE_WP_API_URL</code> inside <code className="font-mono text-xs bg-paper px-1.5 py-0.5">.env</code> to replace the local files inside <code className="font-mono text-xs bg-paper px-1.5 py-0.5">src/data/</code> with live REST responses without changing any page template layout.
                  </p>
                  <p>
                    Reusable React templates (<code className="font-mono text-xs bg-paper px-1.5 py-0.5">ProjectDetailPage</code> and <code className="font-mono text-xs bg-paper px-1.5 py-0.5">PersonDetailPage</code>) map one-to-one to <code className="font-mono text-xs bg-paper px-1.5 py-0.5">single-project.php</code> and <code className="font-mono text-xs bg-paper px-1.5 py-0.5">single-person.php</code>.
                  </p>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
