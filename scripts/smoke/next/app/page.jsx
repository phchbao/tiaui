// A server component page: the kit's "use client" modules must be importable from here.
import { TiaButton, TiaCard, TiaProvider } from '@tiaui/ui';

export default function Page() {
  return (
    <TiaProvider lang="vi">
      <TiaCard title="tiaui">
        <TiaButton tiaId="smoke.save" variant="primary" label="Lưu" />
      </TiaCard>
    </TiaProvider>
  );
}
