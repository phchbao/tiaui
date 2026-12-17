import { Fragment } from 'react';
import { Typography } from 'antd';
import { useUiText } from '../i18n';

/** Code sample with a copy action. */
export function CodeBlock({ code }: { code: string }) {
  const t = useUiText();
  return (
    <div className="pg-code">
      <Typography.Text
        className="pg-code__copy"
        copyable={{ text: code, tooltips: [t('code.copy'), t('code.copied')] }}
      />
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

/** Renders `backtick` spans of README text as inline code. */
export function InlineCode({ text }: { text: string }) {
  return (
    <>
      {text.split('`').map((part, i) => (
        <Fragment key={i}>
          {i % 2 === 1 ? <code className="pg-inline-code">{part}</code> : part.replace(/\*\*/g, '')}
        </Fragment>
      ))}
    </>
  );
}
