# AGENTS.md: tiaui

Guide for people and AI agents working in this repo. Keep this file short; details live in `docs/rules/`.

## Stack

- React 18/19 + TypeScript (strict), Vite, Vitest + Testing Library
- Ant Design 6 (`antd`, `@ant-design/icons`), dayjs
- i18n: the kit takes a `t(key, params)` function; playground and template use i18next
- Yarn 1 workspaces, tsup for packages, changesets for releases

Ant Design reference for agents: <https://ant.design/docs/react/for-agents> and <https://ant.design/docs/react/llms>.

## Invariants

1. Components are named `Tia<Name>`. There is one component per job; extend it, do not fork it.
2. `@tiaui/ui` never imports `@tiaui/config`, apps or templates. `@tiaui/config` has no React.
3. No hard-coded user-facing text in components or screens: use catalog keys.
4. No hex colors, `!important` or global selectors in components: use tokens and `--tia-*` variables.
5. Customization is data (`tiaui.config.json`): allowlisted tokens and props only, no free CSS or text.
6. Importing a package runs no code with side effects.
7. Dependencies must be MIT, ISC, BSD or Apache-2.0. Use no company theme, icon, font or name.
8. Every behavior change comes with a test.

## Read first

| Work                                  | Read                              |
| ------------------------------------- | --------------------------------- |
| Add or change a component             | `docs/rules/component-api.md`     |
| Allowlists, config, layers, migration | `docs/rules/customization.md`     |
| CSS, tokens, class names              | `docs/rules/styling-tokens.md`    |
| Text, keys, languages                 | `docs/rules/i18n.md`              |
| Build, exports, release, licenses     | `docs/rules/packaging-release.md` |
| Tests and accessibility               | `docs/rules/testing-a11y.md`      |

## Commands

```bash
yarn dev        # playground
yarn test       # all tests
yarn lint && yarn typecheck
yarn build
yarn changeset  # describe a package change
```
