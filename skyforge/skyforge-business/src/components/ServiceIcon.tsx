import {
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  Handshake,
  Headphones,
  Layers,
  Lightbulb,
  MessageSquare,
  Settings,
} from 'lucide-react';
import type { PrincipleItem, ServiceItem } from '@/src/types';

export function ServiceIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: ServiceItem['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'briefcase':
      return <Briefcase className={className} strokeWidth={1.75} />;
    case 'code':
      return <Code2 className={className} strokeWidth={1.75} />;
    case 'headphones':
      return <Headphones className={className} strokeWidth={1.75} />;
    case 'compass':
      return <Compass className={className} strokeWidth={1.75} />;
    case 'layers':
      return <Layers className={className} strokeWidth={1.75} />;
    case 'settings':
      return <Settings className={className} strokeWidth={1.75} />;
  }
}

export function PrincipleIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: PrincipleItem['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'check':
      return <CheckCircle2 className={className} strokeWidth={1.75} />;
    case 'lightbulb':
      return <Lightbulb className={className} strokeWidth={1.75} />;
    case 'message':
      return <MessageSquare className={className} strokeWidth={1.75} />;
    case 'handshake':
      return <Handshake className={className} strokeWidth={1.75} />;
  }
}
