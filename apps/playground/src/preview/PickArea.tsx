import { useEffect, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { docOf } from '../docs/catalog';
import type { SelectedInstance } from '../panel/InstanceEditor';

export interface PickAreaProps {
  /** When on, a click selects a component instead of using it (Alt+click always selects). */
  picking: boolean;
  selectedId: string | undefined;
  onSelect: (instance: SelectedInstance) => void;
  children: ReactNode;
}

interface Hover {
  label: string;
  top: number;
  left: number;
}

const instanceAt = (target: EventTarget) =>
  target instanceof Element ? target.closest<HTMLElement>('[data-tia-id]') : null;

const nameOf = (element: HTMLElement) => {
  const key = element.dataset.tiaComponent ?? '';
  return `${docOf(key)?.name ?? key} · ${element.dataset.tiaId ?? ''}`;
};

const swallow = (event: MouseEvent<HTMLDivElement>) => {
  event.preventDefault();
  event.stopPropagation();
};

function useScrollToSelected(selectedId: string | undefined) {
  useEffect(() => {
    if (!selectedId) return;
    document
      .querySelector(`[data-tia-id="${selectedId}"]`)
      ?.scrollIntoView?.({ block: 'center', behavior: 'smooth' });
  }, [selectedId]);
}

function pickCapture(picking: boolean, onSelect: PickAreaProps['onSelect']) {
  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    const target = picking || event.altKey ? instanceAt(event.target) : null;
    if (!target) return;
    swallow(event);
    onSelect({ tiaId: target.dataset.tiaId ?? '', component: target.dataset.tiaComponent ?? '' });
  };
  // Some controls (e.g. Select) open on mousedown, so picking must swallow it too.
  const onMouseDownCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!(picking || event.altKey) || !instanceAt(event.target)) return;
    swallow(event);
  };
  return { onClickCapture, onMouseDownCapture };
}

function useHoverLabel(picking: boolean) {
  const [hover, setHover] = useState<Hover>();
  const onMouseOver = (event: MouseEvent<HTMLDivElement>) => {
    const target = picking ? instanceAt(event.target) : null;
    if (!target) return setHover(undefined);
    const rect = target.getBoundingClientRect();
    setHover({ label: nameOf(target), top: rect.top, left: rect.left });
  };
  return { hover, handlers: { onMouseOver, onMouseLeave: () => setHover(undefined) } };
}

interface HoverLabelProps {
  hover: Hover;
}

function HoverLabel({ hover }: HoverLabelProps) {
  return (
    <div className="pg-pick__label" style={{ top: Math.max(hover.top - 24, 0), left: hover.left }}>
      {hover.label}
    </div>
  );
}

/** Wraps live components: pick-to-select, a name label on hover while picking, and a highlight. */
export function PickArea({ picking, selectedId, onSelect, children }: PickAreaProps) {
  const { hover, handlers } = useHoverLabel(picking);
  useScrollToSelected(selectedId);
  return (
    <div
      className={picking ? 'pg-pick pg-pick--on' : 'pg-pick'}
      {...pickCapture(picking, onSelect)}
      {...handlers}
    >
      {selectedId && (
        <style>{`[data-tia-id="${selectedId}"] { outline: 2px dashed var(--tia-color-primary); outline-offset: 2px; }`}</style>
      )}
      {picking && hover && <HoverLabel hover={hover} />}
      {children}
    </div>
  );
}
