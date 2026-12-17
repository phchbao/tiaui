# @tiaui/config

Pure TypeScript (no React) helpers for the tiaui config file: JSON schema, validation against
allowlists, migrations, sparse editing, theme resolution, language catalogs and "Used in" indexes.

```ts
import { loadConfig, globalTheme } from '@tiaui/config';
import { tiaAllowlists } from '@tiaui/ui';

const { config, issues } = loadConfig(json, { allowlists: tiaAllowlists });
```

The JSON schema ships as `@tiaui/config/schema.json`. MIT licensed.
