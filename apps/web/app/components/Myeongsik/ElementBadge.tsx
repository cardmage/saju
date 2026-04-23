import type { FiveElement } from '@saju-app/shared-types';

const ELEMENT_CONFIG: Record<FiveElement, { color: string; label: string }> = {
  '목': { color: 'text-element-wood', label: '목' },
  '화': { color: 'text-element-fire', label: '화' },
  '토': { color: 'text-element-earth', label: '토' },
  '금': { color: 'text-element-metal', label: '금' },
  '수': { color: 'text-element-water', label: '수' },
};

export function ElementBadge({ element }: { element: FiveElement }) {
  const config = ELEMENT_CONFIG[element];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${config.color}`}>
      {config.label}
    </span>
  );
}
