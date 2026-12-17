# sk-movies-ui

Shared Svelte 5 components and design tokens for SK Movies.

## Use it

```bash
npm install sk-movies-ui
```

```svelte
<script>
	import 'sk-movies-ui/tokens.css';
	import { Button } from 'sk-movies-ui';
</script>

<Button onclick={save}>Save</Button>
```

Components: `Button`, `TextField`, `Card`. Re-theme by overriding the `--sk-*` variables.

## Develop

```bash
npm install
npm run storybook    # component workshop on http://localhost:6006
npm run check        # type check
npm run build        # build dist/ and lint the package
```

Every component has a `*.stories.ts` next to it. Stories are the documentation and the visual tests.

## Release process

1. Make the change on a branch and run `npm run changeset`. Choose the bump and describe the change:
   - **patch**: a fix, no API change
   - **minor**: something new that doesn't break anyone
   - **major**: a removed or renamed prop, component or token (before 1.0.0, use minor)
2. Open a pull request. **CI** checks, builds and requires the changeset. **Visual review**
   (Chromatic) shows every story that looks different; accept or reject each change there.
3. Merge. **Release** opens or updates a "Version Packages" pull request with the new version and
   `CHANGELOG.md`.
4. Merge that pull request when you want to ship. The package is published to npm and tagged.

A change that doesn't affect users (docs, CI) can use `npm run changeset -- --empty`.

## One-time setup

1. **GitHub**: create the `sk-design-system` repository and push. Under *Settings → Actions →
   General*, allow GitHub Actions to create pull requests.
2. **Chromatic**: sign in at chromatic.com with GitHub, add the project, and save its token as the
   repository secret `CHROMATIC_PROJECT_TOKEN`.
3. **npm**: create an account, then publish the first version by hand (`npm login`,
   `npm run build`, `npm publish`). Afterwards, in the package settings, add a *trusted publisher*:
   GitHub Actions, this repository, workflow `release.yml`. No npm token is needed. Finally add the
   repository variable `NPM_PUBLISH` with the value `true`, which switches publishing on.
4. **Branch protection** for `main`: require the CI and Chromatic checks.

Pull requests opened by the release workflow don't start other workflows by themselves. If the
"Version Packages" pull request waits on required checks, close and reopen it.
