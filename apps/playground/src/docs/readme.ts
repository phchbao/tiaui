/** A component README split into the parts the component page shows. */
export interface ReadmeParts {
  usage: string;
  props: [string, string][];
  notes: string[];
}

// The READMEs next to each component are the single source of usage code and prop notes.
const readmes = import.meta.glob<string>('../../../../packages/ui/src/components/*/README.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const cells = (line: string) =>
  line
    .split('|')
    .slice(1, -1)
    .map((cell) => cell.trim());

const isNote = (line: string) =>
  line.trim() !== '' &&
  !line.startsWith('#') &&
  !line.startsWith('|') &&
  !line.startsWith('**Customizable');

const isPropRow = (line: string) =>
  line.startsWith('|') && !/^\|\s*-/.test(line) && !/^\|\s*(Prop|Method)\s*\|/.test(line);

interface ParseState {
  parts: ReadmeParts;
  inCode: boolean;
  code: string[];
  paragraph: string[];
}

function flushParagraph(state: ParseState) {
  if (state.paragraph.length === 0) return;
  state.parts.notes.push(state.paragraph.join(' '));
  state.paragraph.length = 0;
}

function readTextLine(state: ParseState, line: string) {
  if (isPropRow(line)) {
    const [prop = '', note = ''] = cells(line);
    state.parts.props.push([prop, note]);
    return;
  }
  if (isNote(line)) {
    state.paragraph.push(line.trim());
    return;
  }
  flushParagraph(state);
}

/** Usage = first code block; props = table rows; notes = other paragraphs except "Customizable". */
export function readmeParts(markdown: string): ReadmeParts {
  const state: ParseState = {
    parts: { usage: '', props: [], notes: [] },
    inCode: false,
    code: [],
    paragraph: [],
  };
  for (const line of markdown.split(/\r?\n/)) {
    if (line.startsWith('```')) {
      if (state.inCode && !state.parts.usage) state.parts.usage = state.code.join('\n');
      state.inCode = !state.inCode;
      continue;
    }
    if (state.inCode) state.code.push(line);
    else readTextLine(state, line);
  }
  flushParagraph(state);
  return state.parts;
}

export function readmeOf(key: string): ReadmeParts {
  const entry = Object.entries(readmes).find(([path]) =>
    path.includes(`/components/${key}/README.md`),
  );
  return readmeParts(entry?.[1] ?? '');
}
