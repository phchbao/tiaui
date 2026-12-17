import { useState } from 'react';
import { Button, Flex, Input, Popover, Tag, Typography } from 'antd';
import type { Place, UsedIn } from '@tiaui/config';
import { docOf } from '../docs/catalog';
import { useUiText } from '../i18n';
import type { UiText } from '../i18n';

interface Chip {
  label: string;
  group: string;
  place?: Place;
}

const INLINE = 2;

const nameOf = (component: string) => docOf(component)?.name ?? component;

function chipsFromUsedIn(usedIn: UsedIn, t: UiText): Chip[] {
  const screenName = (id: string) => t(`screen.name.${id}`);
  return [
    ...usedIn.all.map((a) => ({
      label: t('usedIn.all', { name: nameOf(a.component), n: a.count }),
      group: t('usedIn.allScreens'),
    })),
    ...usedIn.places.map((place) => ({
      label: `${screenName(place.screenId)} › ${nameOf(place.component)}`,
      group: screenName(place.screenId),
      place,
    })),
  ];
}

function ChipView({ chip, onJump }: { chip: Chip; onJump: (place: Place) => void }) {
  const { place } = chip;
  if (!place) return <Tag>{chip.label}</Tag>;
  return (
    <Button size="small" type="dashed" title={place.tiaId} onClick={() => onJump(place)}>
      {chip.label}
    </Button>
  );
}

interface ChipsProps {
  chips: Chip[];
  onJump: (place: Place) => void;
}

interface PlaceGroupProps extends ChipsProps {
  group: string;
}

function PlaceGroup({ group, chips, onJump }: PlaceGroupProps) {
  return (
    <div>
      <Typography.Text type="secondary">{group}</Typography.Text>
      {chips.map((chip) => (
        <div role="listitem" key={chip.place?.tiaId ?? chip.label}>
          <ChipView chip={chip} onJump={onJump} />
        </div>
      ))}
    </div>
  );
}

/** The chips under one heading per screen, in first-seen order. */
function PlaceGroups({ chips, onJump }: ChipsProps) {
  const groups = [...new Set(chips.map((c) => c.group))];
  return (
    <div className="pg-used-in__list" role="list">
      {groups.map((group) => (
        <PlaceGroup
          key={group}
          group={group}
          chips={chips.filter((c) => c.group === group)}
          onJump={onJump}
        />
      ))}
    </div>
  );
}

function PlaceList({ chips, onJump }: ChipsProps) {
  const t = useUiText();
  const [filter, setFilter] = useState('');
  const shown = chips.filter((c) => c.label.toLowerCase().includes(filter.toLowerCase()));
  return (
    <div className="pg-used-in">
      <Input
        size="small"
        allowClear
        aria-label={t('usedIn.filterAria')}
        placeholder={t('usedIn.filter')}
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <PlaceGroups chips={shown} onJump={onJump} />
    </div>
  );
}

/** Two places inline; the rest behind a click-opened, filterable, scrolling `+N` panel. */
export function UsedInCell({
  usedIn,
  onJump,
}: {
  usedIn: UsedIn | undefined;
  onJump: (place: Place) => void;
}) {
  const t = useUiText();
  const chips = usedIn ? chipsFromUsedIn(usedIn, t) : [];
  if (chips.length === 0)
    return <Typography.Text type="secondary">{t('usedIn.notUsed')}</Typography.Text>;
  return (
    <Flex wrap gap={4}>
      {chips.slice(0, INLINE).map((chip) => (
        <ChipView key={chip.place?.tiaId ?? chip.label} chip={chip} onJump={onJump} />
      ))}
      {chips.length > INLINE && (
        <Popover
          trigger="click"
          title={t('usedIn.title', { n: chips.length })}
          content={<PlaceList chips={chips} onJump={onJump} />}
        >
          <Button size="small">+{chips.length - INLINE}</Button>
        </Popover>
      )}
    </Flex>
  );
}
