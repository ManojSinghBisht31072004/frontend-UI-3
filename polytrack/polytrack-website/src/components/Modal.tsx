import React from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ open, onClose, title, subtitle, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#0D2B24]/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E5EAE3] bg-white p-6 shadow-floating">
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E5EAE3] pb-4">
          <div>
            <h3 className="text-lg font-bold text-[#123C32]">{title}</h3>
            {subtitle && <p className="mt-0.5 text-sm text-[#78847D]">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2.5 py-1 text-sm font-semibold text-[#78847D] hover:bg-[#F7F8F3] hover:text-[#123C32]"
          >
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
