import { FileText, Mail, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { TabBar } from '../components/TabBar';
import { GALLERY_MEDIA } from '../data/activities';
import { CARE_DOCUMENTS } from '../data/documents';
import { TEAM_MEMBERS } from '../data/team';
import { ActivityMedia, CareDocument, TeamTab } from '../types/care';

interface TeamMediaPageProps {
  activeTab: TeamTab;
  onTabChange: (tab: TeamTab) => void;
  onSelectPhoto: (media: ActivityMedia) => void;
}

export function TeamMediaPage({
  activeTab,
  onTabChange,
  onSelectPhoto,
}: TeamMediaPageProps) {
  const [albumFilter, setAlbumFilter] = useState<'All' | ActivityMedia['album']>('All');
  const [selectedDoc, setSelectedDoc] = useState<CareDocument | null>(null);

  const visiblePhotos =
    albumFilter === 'All'
      ? GALLERY_MEDIA
      : GALLERY_MEDIA.filter((m) => m.album === albumFilter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102621]">
          Team & Media
        </h1>
        <p className="text-sm text-[#6C7F79] mt-1">
          On-duty clinicians, shareable care documents, and curated resident photography
        </p>
      </div>

      <TabBar
        ariaLabel="Team and media sections"
        activeTab={activeTab}
        onChange={onTabChange}
        tabs={[
          { id: 'directory', label: 'Care Team', count: TEAM_MEMBERS.length },
          { id: 'documents', label: 'Documents & Reports', count: CARE_DOCUMENTS.length },
          { id: 'gallery', label: 'Photo Gallery', count: GALLERY_MEDIA.length },
        ]}
      />

      {/* Tab 1: Care Team */}
      {activeTab === 'directory' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {TEAM_MEMBERS.map((member) => {
            const statusColor =
              member.status === 'On Duty'
                ? 'text-[#166534]'
                : member.status === 'Break'
                  ? 'text-[#9A4B08]'
                  : 'text-[#6C7F79]';

            return (
              <article
                key={member.id}
                className="bg-white border border-[#E1E7E4] rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {member.avatar ? (
                      <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-[#E1E7E4]">
                        <SafeImage
                          src={member.avatar}
                          alt={member.name}
                          className="w-full h-full object-cover"
                          fallbackLabel={member.initials}
                        />
                      </div>
                    ) : (
                      <div
                        className={`w-12 h-12 rounded-full shrink-0 flex items-center justify-center text-sm font-semibold ${member.tone}`}
                      >
                        {member.initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h2 className="text-sm font-semibold text-[#102621] truncate">
                        {member.name}
                      </h2>
                      <p className="text-xs text-[#6C7F79] truncate">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <span className={`text-xs font-semibold shrink-0 ${statusColor}`}>
                    {member.status}
                  </span>
                </div>

                <div className="text-xs text-[#4B605A] space-y-1">
                  <p>{member.specialty}</p>
                  <p className="font-mono text-[#6C7F79] tabular-nums">
                    {member.shift} · {member.assignedCount} residents
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F0F4F2] flex items-center gap-4 text-xs font-medium text-[#1F7A63]">
                  <a
                    href={`mailto:${member.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#10322B]"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Email
                  </a>
                  <a
                    href={`tel:${member.phone.replace(/[^0-9]/g, '')}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#10322B]"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {member.phone}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : null}

      {/* Tab 2: Documents & Reports (concise 5-column table) */}
      {activeTab === 'documents' ? (
        <div className="bg-white border border-[#E1E7E4] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E1E7E4] bg-[#FAFBFB] text-xs font-semibold text-[#5B6E68]">
                  <th className="py-3 px-5">Document Title</th>
                  <th className="py-3 px-4">Resident</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Updated</th>
                  <th className="py-3 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F4F2] text-sm">
                {CARE_DOCUMENTS.map((doc) => (
                  <tr key={doc.id} className="hover:bg-[#FAFBFB] transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-2.5">
                        <FileText className="w-4 h-4 text-[#1F7A63] shrink-0" />
                        <div>
                          <p className="font-medium text-[#102621]">{doc.title}</p>
                          <p className="text-xs text-[#6C7F79]">
                            {doc.author} · {doc.size}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#354B45] whitespace-nowrap">
                      {doc.residentName}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#4B605A] whitespace-nowrap">
                      {doc.category}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#6C7F79] tabular-nums whitespace-nowrap">
                      {doc.updatedAt}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedDoc(doc)}
                        className="text-xs font-semibold text-[#1F7A63] hover:text-[#10322B] cursor-pointer whitespace-nowrap"
                      >
                        Preview
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {/* Tab 3: Photo Gallery */}
      {activeTab === 'gallery' ? (
        <div className="space-y-5">
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDF1EF] rounded-lg"
            role="group"
            aria-label="Filter photo album"
          >
            {(['All', 'Mobility', 'Nutrition', 'Recreation', 'Clinical'] as const).map(
              (album) => (
                <button
                  key={album}
                  type="button"
                  onClick={() => setAlbumFilter(album)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                    albumFilter === album
                      ? 'bg-white text-[#10322B] shadow-xs'
                      : 'text-[#5A6D67] hover:text-[#102621]'
                  }`}
                >
                  {album}
                </button>
              )
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
            {visiblePhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onSelectPhoto(photo)}
                className="group bg-white border border-[#E1E7E4] rounded-2xl overflow-hidden text-left transition-colors hover:border-[#CDD6D1] cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E8EFEA]">
                  <SafeImage
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    fallbackLabel={photo.album}
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#102621]">
                      {photo.caption}
                    </p>
                    <p className="text-xs text-[#6C7F79] mt-0.5">
                      {photo.album} · {photo.date}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* Document Preview Modal */}
      {selectedDoc ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B241F]/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedDoc(null)}
        >
          <div
            className="w-full max-w-lg bg-white border border-[#E1E7E4] rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-[#E1E7E4] flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-[#6C7F79]">
                  {selectedDoc.category} · {selectedDoc.updatedAt}
                </p>
                <h3 className="text-lg font-semibold text-[#102621] mt-1">
                  {selectedDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="p-1.5 rounded-lg border border-[#E1E7E4] text-[#4B605A] hover:bg-[#F5F7F6] cursor-pointer"
                aria-label="Close document preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-xs text-[#6C7F79]">
                Resident:{' '}
                <span className="font-semibold text-[#102621]">
                  {selectedDoc.residentName}
                </span>{' '}
                · Author: {selectedDoc.author}
              </p>
              <p className="text-sm text-[#354B45] leading-relaxed">
                {selectedDoc.summary}
              </p>
              <div className="pt-4 border-t border-[#F0F4F2] flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-lg border border-[#DCE3DF] text-xs font-medium text-[#102621] hover:bg-[#F5F7F6] cursor-pointer"
                >
                  Print Summary
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDoc(null)}
                  className="px-4 py-2 rounded-lg bg-[#1F7A63] text-white text-xs font-medium hover:bg-[#186350] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
