import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ConfiguredProviders } from '@tiaui/screens';
import { tiaAllowlists } from '@tiaui/ui';
import { componentDocs } from './catalog';
import { ComponentPage } from './ComponentPage';
import { demos } from './demos';
import { readmeOf, readmeParts } from './readme';

describe('component docs', () => {
  it('cover every kit component with a demo, usage code and props', () => {
    const kit = Object.keys(tiaAllowlists).filter((key) => key !== 'global');
    expect(componentDocs.map((d) => d.key).sort()).toEqual(kit.sort());
    for (const { key } of componentDocs) {
      expect(demos[key], key).toBeTypeOf('function');
      expect(readmeOf(key).usage, key).not.toBe('');
      expect(readmeOf(key).props.length, key).toBeGreaterThan(0);
    }
  });

  it('splits a README into usage, props and wrapped notes', () => {
    const parts = readmeParts(
      '# TiaX\n\n```tsx\n<TiaX a />\n```\n\n| Prop | Notes |\n| --- | --- |\n| `a` | The a |\n\nLine one\nline two.\n\n**Customizable:** x.\n',
    );
    expect(parts).toEqual({
      usage: '<TiaX a />',
      props: [['`a`', 'The a']],
      notes: ['Line one line two.'],
    });
  });

  it.each(componentDocs.map((d) => [d.name, d] as const))(
    '%s page renders its demo',
    (_name, doc) => {
      const Demo = demos[doc.key];
      if (!Demo) throw new Error(doc.key);
      render(
        <ComponentPage
          doc={doc}
          onOpenScreen={vi.fn()}
          demo={
            <ConfiguredProviders config={{ schemaVersion: 1 }} lang="en">
              <Demo />
            </ConfiguredProviders>
          }
        />,
      );
      expect(screen.getByRole('heading', { name: doc.name })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'Props' })).toBeInTheDocument();
    },
  );
});
