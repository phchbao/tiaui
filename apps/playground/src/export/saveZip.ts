interface SaveFileHandle {
  createWritable: () => Promise<{
    write: (data: Blob) => Promise<void>;
    close: () => Promise<void>;
  }>;
}

type SavePicker = (options: {
  suggestedName: string;
  types: { description: string; accept: Record<string, string[]> }[];
}) => Promise<SaveFileHandle>;

export type SaveResult = 'saved' | 'downloaded' | 'cancelled';

function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Lets the user pick a location where supported (Chromium); otherwise downloads normally. */
export async function saveZip(
  bytes: Uint8Array,
  name: string,
  target: object = window,
): Promise<SaveResult> {
  const blob = new Blob([bytes as BlobPart], { type: 'application/zip' });
  const picker = (target as { showSaveFilePicker?: SavePicker }).showSaveFilePicker;
  if (!picker) {
    download(blob, name);
    return 'downloaded';
  }
  try {
    const handle = await picker.call(target, {
      suggestedName: name,
      types: [{ description: 'Zip archive', accept: { 'application/zip': ['.zip'] } }],
    });
    const writable = await handle.createWritable();
    await writable.write(blob);
    await writable.close();
    return 'saved';
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return 'cancelled';
    throw error;
  }
}
