import {
  PRIORITY_BADGE_CLASSES,
  PRIORITY_LABELS,
  type Priority,
} from '@/shared/constants';
import { Badge } from '@/shared/components/Badge';
import { cn } from '@/shared/utils/cn';

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <Badge className={cn(PRIORITY_BADGE_CLASSES[priority])}>
      {PRIORITY_LABELS[priority]}
    </Badge>
  );
}
