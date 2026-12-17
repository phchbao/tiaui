import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { Pagination, theme } from 'antd';
import { TiaProvider, TiaScreenScope } from './TiaProvider';
import { useTiaOverrides, useTiaText } from './hooks';
import type { TiaInstanceProps } from './hooks';

function Text({ k, n }: { k: string; n?: number }) {
  const text = useTiaText();
  return <span>{text(k, n === undefined ? undefined : { n })}</span>;
}

function Primary() {
  const { token } = theme.useToken();
  return <span>{token.colorPrimary}</span>;
}

function Probe(props: TiaInstanceProps & { size?: string }) {
  const merged = useTiaOverrides('Button', props);
  return <span>{merged.size}</span>;
}

describe('TiaProvider', () => {
  it('uses built-in defaults in the active language', () => {
    render(
      <TiaProvider lang="vi">
        <Text k="tia.table.total" n={5} />
      </TiaProvider>,
    );
    expect(screen.getByText('Tổng 5 dòng')).toBeInTheDocument();
  });

  it('prefers the host translate function and falls back when it returns the key', () => {
    const t = (key: string) => (key === 'tia.modal.ok' ? 'Agree' : key);
    render(
      <TiaProvider lang="en" t={t}>
        <Text k="tia.modal.ok" />
        <Text k="tia.modal.cancel" />
      </TiaProvider>,
    );
    expect(screen.getByText('Agree')).toBeInTheDocument();
    expect(screen.getByText('Cancel')).toBeInTheDocument();
  });

  it('loads Ant Design locale data for the language', async () => {
    render(
      <TiaProvider lang="vi">
        <Pagination total={50} showSizeChanger />
      </TiaProvider>,
    );
    await waitFor(() => expect(screen.getByText('10 / trang')).toBeInTheDocument());
  });

  it('screen theme wins over global theme inside the scope only', () => {
    render(
      <TiaProvider theme={{ token: { colorPrimary: '#1677ff' } }}>
        <Primary />
        <TiaScreenScope screenId="list" theme={{ token: { colorPrimary: '#00aa55' } }}>
          <Primary />
        </TiaScreenScope>
      </TiaProvider>,
    );
    expect(screen.getByText('#1677ff')).toBeInTheDocument();
    expect(screen.getByText('#00aa55')).toBeInTheDocument();
  });

  it('merges instance overrides with the screen id', () => {
    const resolveOverrides = ({ tiaId, screenId }: { tiaId?: string; screenId?: string }) =>
      tiaId === 'list.save' && screenId === 'list' ? { size: 'small' } : {};
    render(
      <TiaProvider resolveOverrides={resolveOverrides}>
        <TiaScreenScope screenId="list">
          <Probe tiaId="list.save" size="large" />
          <Probe tiaId="list.other" size="large" />
        </TiaScreenScope>
      </TiaProvider>,
    );
    expect(screen.getByText('small')).toBeInTheDocument();
    expect(screen.getByText('large')).toBeInTheDocument();
  });
});
