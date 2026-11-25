# Changesets

Versioning for the monorepo packages via [Changesets](https://github.com/changesets/changesets).

- Add a changeset when making a change to a package:
  `npx changeset`
- Apply version bumps and update changelogs: `npm run release` (runs `changeset version`).
- Publish to npm: `npx changeset publish`.

The version of `@shinvik/react-scrollable-docs` is linked to `@shinvik/react-scrollable`
via `linked`, so both always share the same version. The docs app is `private`
— it is not published to a registry, but built for deployment to GitHub Pages.