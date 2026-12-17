import type { CSSProperties, FormEvent, FormHTMLAttributes, ReactNode } from 'react';
import { ReloadOutlined, SearchOutlined } from '@ant-design/icons';
import { tiaDataAttrs, useTiaOverrides, useTiaText } from '../../provider/hooks';
import type { TiaInstanceProps } from '../../provider/hooks';
import type { TiaAllowlist } from '../../allowlist';
import { TiaButton } from '../Button/TiaButton';
import './TiaSearchBar.css';

type SearchBarPart = 'fields' | 'actions';

export interface TiaSearchBarProps
  extends TiaInstanceProps, Omit<FormHTMLAttributes<HTMLFormElement>, 'onSubmit' | 'onReset'> {
  /** Runs on the search button and on Enter in any field. */
  onSearch: () => void;
  /** Shows a reset button when given. */
  onReset?: () => void;
  submitLabel?: ReactNode;
  resetLabel?: ReactNode;
  loading?: boolean;
  classNames?: Partial<Record<SearchBarPart, string>>;
  styles?: Partial<Record<SearchBarPart, CSSProperties>>;
}

interface SearchBarActionsProps extends Pick<
  TiaSearchBarProps,
  'onReset' | 'submitLabel' | 'resetLabel' | 'loading'
> {
  className?: string;
  style?: CSSProperties;
}

const searchBarPartClass = (part: SearchBarPart, extra?: string) =>
  [`tia-search-bar__${part}`, extra].filter(Boolean).join(' ');

/** Submit handler that keeps the page and runs `onSearch` instead. */
const searchOnSubmit = (onSearch: () => void) => (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  onSearch();
};

function SearchBarActions(props: SearchBarActionsProps) {
  const { onReset, submitLabel, resetLabel, loading, className, style } = props;
  const text = useTiaText();
  return (
    <div className={searchBarPartClass('actions', className)} style={style}>
      {onReset && (
        <TiaButton
          icon={<ReloadOutlined />}
          label={resetLabel ?? text('tia.search.reset')}
          onClick={onReset}
        />
      )}
      <TiaButton
        variant="primary"
        htmlType="submit"
        icon={<SearchOutlined />}
        loading={loading}
        label={submitLabel ?? text('tia.search.submit')}
      />
    </div>
  );
}

/** Filter row: put filter fields as children; Enter in any field searches. */
export function TiaSearchBar(input: TiaSearchBarProps) {
  const props = useTiaOverrides('SearchBar', input);
  const { tiaId, onSearch, onReset, submitLabel, resetLabel, loading, ...formProps } = props;
  const { classNames, styles, className, children, ...rest } = formProps;
  const actions = { onReset, submitLabel, resetLabel, loading };
  return (
    <form
      role="search"
      className={['tia-search-bar', className].filter(Boolean).join(' ')}
      onSubmit={searchOnSubmit(onSearch)}
      {...tiaDataAttrs('SearchBar', tiaId)}
      {...rest}
    >
      <div className={searchBarPartClass('fields', classNames?.fields)} style={styles?.fields}>
        {children}
      </div>
      <SearchBarActions {...actions} className={classNames?.actions} style={styles?.actions} />
    </form>
  );
}

export const tiaSearchBarAllowlist: TiaAllowlist = {
  component: 'SearchBar',
  tokens: {},
  props: { submitLabel: { control: 'key' }, resetLabel: { control: 'key' } },
  builtinKeys: ['tia.search.submit', 'tia.search.reset'],
};
