import { afterEach, describe, expect, it, vi } from 'vitest';
import { saveZip } from './saveZip';

const bytes = new Uint8Array([1, 2, 3]);

afterEach(() => vi.restoreAllMocks());

describe('saveZip', () => {
  it('opens a save dialog with the name prefilled and writes the file', async () => {
    const write = vi.fn();
    const close = vi.fn();
    const showSaveFilePicker = vi
      .fn()
      .mockResolvedValue({ createWritable: async () => ({ write, close }) });
    expect(await saveZip(bytes, 'tiaui-app-x.zip', { showSaveFilePicker })).toBe('saved');
    expect(showSaveFilePicker.mock.calls[0]?.[0]).toMatchObject({
      suggestedName: 'tiaui-app-x.zip',
    });
    expect(write).toHaveBeenCalledTimes(1);
    expect(close).toHaveBeenCalledTimes(1);
  });

  it('saves nothing and reports no error when the dialog is cancelled', async () => {
    const showSaveFilePicker = vi
      .fn()
      .mockRejectedValue(new DOMException('cancelled', 'AbortError'));
    expect(await saveZip(bytes, 'a.zip', { showSaveFilePicker })).toBe('cancelled');
  });

  it('falls back to a normal download without a save dialog', async () => {
    URL.createObjectURL = vi.fn(() => 'blob:zip');
    URL.revokeObjectURL = vi.fn();
    const click = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => undefined);
    expect(await saveZip(bytes, 'a.zip', {})).toBe('downloaded');
    expect(click).toHaveBeenCalledTimes(1);
  });
});
