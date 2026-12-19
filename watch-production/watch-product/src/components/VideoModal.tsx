import { useEffect, useState } from 'react';
import { X, Play } from 'lucide-react';
import { getEmbedInfo } from '@/utils/video';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  initialUrl: string;
  videoNote?: string;
}

export function VideoModal({
  isOpen,
  onClose,
  title,
  initialUrl,
  videoNote,
}: VideoModalProps) {
  const [urlInput, setUrlInput] = useState(initialUrl);
  const [activeUrl, setActiveUrl] = useState(initialUrl);
  const [error, setError] = useState('');

  useEffect(() => {
    setUrlInput(initialUrl);
    setActiveUrl(initialUrl);
    setError('');
  }, [initialUrl, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const embed = getEmbedInfo(activeUrl);

  const handleLoadUrl = (event: React.FormEvent) => {
    event.preventDefault();
    const info = getEmbedInfo(urlInput);
    if (info.type === 'none') {
      setError('Enter a valid Vimeo, YouTube, or direct MP4/WebM URL.');
      return;
    }
    setError('');
    setActiveUrl(urlInput.trim());
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Video screening: ${title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/95 p-4 md:p-10"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-charcoal border border-ivory/15 text-ivory"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-ivory/10 px-6 py-4">
          <div className="min-w-0">
            <p className="text-[11px] tracking-[0.22em] uppercase text-bronze">
              Screening Room
            </p>
            <h3 className="truncate font-serif text-2xl font-normal text-ivory">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video modal"
            className="inline-flex h-10 w-10 items-center justify-center text-ivory/80 hover:text-bronze transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-bronze"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative aspect-video w-full bg-obsidian flex items-center justify-center">
          {embed.type === 'direct' ? (
            <video
              src={embed.embedUrl}
              controls
              autoPlay
              className="h-full w-full object-contain"
            />
          ) : embed.type === 'youtube' || embed.type === 'vimeo' ? (
            <iframe
              src={embed.embedUrl}
              title={title}
              className="h-full w-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="max-w-lg px-6 py-10 text-center space-y-6">
              <div className="mx-auto flex h-14 w-14 items-center justify-center border border-bronze/60 text-bronze">
                <Play className="h-5 w-5 ml-0.5" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <p className="font-serif text-2xl text-ivory">
                  Configurable Video URL Slot
                </p>
                <p className="text-sm leading-relaxed text-muted">
                  {videoNote ||
                    'No showreel URL has been attached to this sample entry yet. Paste a Vimeo, YouTube, or direct MP4 URL below to preview playback.'}
                </p>
              </div>
              <form onSubmit={handleLoadUrl} className="space-y-3 text-left">
                <label htmlFor="video-url-input" className="block text-[11px] tracking-[0.2em] uppercase text-muted">
                  Preview Video URL
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="video-url-input"
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://vimeo.com/123456789"
                    className="flex-1 bg-obsidian border border-ivory/20 px-4 py-2.5 text-sm text-ivory placeholder:text-muted/60 focus:border-bronze focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="whitespace-nowrap shrink-0 bg-ivory px-6 py-2.5 text-[11px] font-medium tracking-[0.2em] uppercase text-obsidian hover:bg-bronze hover:text-ivory transition-colors"
                  >
                    Load Video
                  </button>
                </div>
                {error && (
                  <p className="text-xs text-amber-300" role="alert">
                    {error}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {embed.type !== 'none' && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 px-6 py-3 text-xs text-muted">
            <span className="truncate">{activeUrl}</span>
            <button
              type="button"
              onClick={() => setActiveUrl('')}
              className="text-[11px] tracking-[0.18em] uppercase text-ivory/80 hover:text-bronze transition-colors"
            >
              Change URL
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
