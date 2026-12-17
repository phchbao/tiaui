// Keep Next inside this folder: otherwise it adopts the monorepo root and its tsconfig paths,
// and would build the kit's source instead of the packed package.
export default { turbopack: { root: import.meta.dirname } };
