import { X } from 'lucide-react';
import { useEffect } from 'react';
import { ActivityMedia } from '../types/care';
import { SafeImage } from './SafeImage';

interface PhotoLightboxProps {
  media: ActivityMedia | null;
  onClose: () => void;
}

export function PhotoLightbox({ media, onClose }: PhotoLightboxProps) {
  useEffect(() => {
    if (!media) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [media, onClose]);

  if (!media) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B241F]/80 backdrop-blur-xs p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={media.caption}
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-[4/3] w-full bg-[#E8EFEA]">
          <SafeImage
            src={media.src}
            alt={media.caption}
            className="w-full h-full object-cover"
            fallbackLabel={media.album}
          />
        </div>
        <div className="p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#102621]">{media.caption}</p>
            <p className="text-xs text-[#6C7F79] mt-0.5">
              {media.album} · {media.date}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg border border-[#E1E7E4] flex items-center justify-center text-[#4B605A] hover:bg-[#F5F7F6] transition-colors cursor-pointer shrink-0"
            aria-label="Close photo preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
