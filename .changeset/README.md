# Changesets

Every pull request that changes `@tiaui/ui` or `@tiaui/config` adds a changeset:

```bash
yarn changeset
```

Pick `patch` for fixes, `minor` for new features and deprecations, `major` only for removals that were
deprecated for at least one minor release. See `docs/rules/packaging-release.md`.
