import {
  Atom,
  Database,
  Layers,
  Box,
  Settings,
  PenTool,
} from 'lucide-react';

export function CourseCardIcon({ slug }: { slug: string }) {
  if (slug.includes('react')) {
    return (
      <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-xs border border-white/30 text-white">
        <Atom className="h-7 w-7" />
        <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[10px] font-extrabold text-white border border-white">
          N
        </span>
      </div>
    );
  }
  if (slug.includes('node')) {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-xs border border-white/30 text-white">
        <Database className="h-7 w-7" />
      </div>
    );
  }
  if (slug.includes('capstone')) {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-xs border border-white/30 text-white">
        <Layers className="h-7 w-7" />
      </div>
    );
  }
  if (slug.includes('laravel')) {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-xs border border-white/30 text-white">
        <Box className="h-7 w-7" />
      </div>
    );
  }
  if (slug.includes('database')) {
    return (
      <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-xs border border-white/30 text-white">
        <Database className="h-6 w-6" />
        <Settings className="absolute -bottom-1 -right-1 h-4.5 w-4.5 rounded-full bg-slate-900/75 p-0.5 text-white" />
      </div>
    );
  }
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-xs border border-white/30 text-white">
      <PenTool className="h-7 w-7" />
    </div>
  );
}
