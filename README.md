# tiaui

A small, readable React UI starter built on [Ant Design 6](https://ant.design):

- **`@tiaui/ui`**: `Tia*` components, one per job, with multi-language text and theming driven by config.
- **`@tiaui/config`**: the `tiaui.config.json` format (versioned, validated, sparse) and the logic that applies it.
- **Playground**: browse sample screens, tweak tokens, props and texts live, then export a
  double-click preview (for BA and designers) or a ready-to-run project (for developers).

## Quick start

```bash
yarn            # install (Node 22+, Yarn 1.x)
yarn dev        # open the playground (run `yarn build` once first so Export has the viewer)
yarn test       # run all tests
yarn build      # build packages, viewer and playground
```

## Use the kit in your app

```tsx
import '@tiaui/ui/styles.css';
import { TiaProvider, TiaButton } from '@tiaui/ui';

<TiaProvider lang="en" t={(key, params) => myTranslate(key, params)}>
  <TiaButton variant="primary">{myTranslate('common.action.save')}</TiaButton>
</TiaProvider>;
```

`t` can come from any i18n library. The playground and the exported project use i18next.

## Repository layout

| Path              | What it is                                                     |
| ----------------- | -------------------------------------------------------------- |
| `packages/ui`     | Component kit (`@tiaui/ui`)                                    |
| `packages/config` | Config schema and runtime (`@tiaui/config`)                    |
| `apps/screens`    | The six sample screens shared by playground, viewer and export |
| `apps/playground` | The customization web app                                      |
| `apps/viewer`     | Read-only single-file viewer used by the preview export        |
| `templates/app`   | Project skeleton used by the project export                    |
| `docs/rules`      | How we write code here (start with [AGENTS.md](AGENTS.md))     |

## Install

```bash
yarn add @tiaui/ui antd @ant-design/icons dayjs
yarn add @tiaui/config   # only if you load tiaui.config.json
```

## Release

`@tiaui/ui` and `@tiaui/config` are published to npm together, with the same version.

1. In a pull request that changes a package, run `yarn changeset`, choose the bump (patch, minor
   or major) and describe the change. Commit the generated file in `.changeset/`.
2. After merge, the Release workflow opens a "Version packages" pull request that bumps the versions
   and writes the changelogs.
3. Merging that pull request publishes to npm through trusted publishing (OIDC), with provenance.
   No npm token is stored anywhere.

One-time setup by the repository owner:

1. An npm account with two-factor authentication, and an npm organization named `tiaui`.
2. Publish the first version by hand, because npm only lets you set up trusted publishing for a
   package that exists: `npm login`, then `yarn release` (enter the 2FA code when asked).
3. On npmjs.com, for both `@tiaui/ui` and `@tiaui/config`: Settings → Trusted publishing → GitHub
   Actions, with this repository and the workflow file `release.yml`.

Until the first version exists on npm, the Release workflow only manages the version pull request.

## License

[MIT](LICENSE)
