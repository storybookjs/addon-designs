# @storybook/addon-designs

## 13.0.0

### Major Changes

- [#308](https://github.com/storybookjs/addon-designs/pull/308) [`f0b70b3`](https://github.com/storybookjs/addon-designs/commit/f0b70b3903061bdf299b2451da27d8a4731a1dcb) Thanks [@ndelangen](https://github.com/ndelangen)! - Support Storybook 11 and drop Storybook 10. Emotion helpers now come from `storybook/theming/emotion`. Storybook 11 removed tab addons, so `renderTarget: "tab"` is ignored and the addon always renders as a panel.

### Patch Changes

- [#314](https://github.com/storybookjs/addon-designs/pull/314) [`747b9bf`](https://github.com/storybookjs/addon-designs/commit/747b9bfbc689f0ef50d1e86a59defee2be25b1dc) Thanks [@ndelangen](https://github.com/ndelangen)! - Declare the Storybook 11 minor prerelease ranges in the `storybook` and `@storybook/addon-docs` peer dependencies.

## 12.0.0

### Major Changes

- [#303](https://github.com/storybookjs/addon-designs/pull/303) [`bcd95ad`](https://github.com/storybookjs/addon-designs/commit/bcd95ad49b23b4a27d4ef07b2be1410fae7d677e) Thanks [@valentinpalkovic](https://github.com/valentinpalkovic)! - Support Storybook 11 by replacing the removed `Tabs`, `FlexBar` and `IconButton` UI components with `TabsView`, `Bar` and `Button`. The addon now requires Storybook 10.1 or newer.

### Patch Changes

- [#301](https://github.com/storybookjs/addon-designs/pull/301) [`f6de4e1`](https://github.com/storybookjs/addon-designs/commit/f6de4e1e7db4f56f7e3feebc6ac5814883458eef) Thanks [@JReinhold](https://github.com/JReinhold)! - Broaden Storybook peer dependency ranges to include 11.0 canaries.

## 11.1.4

### Patch Changes

- [#299](https://github.com/storybookjs/addon-designs/pull/299) [`13bb222`](https://github.com/storybookjs/addon-designs/commit/13bb22202e1014d5be1f7d25c21a448924696f42) Thanks [@ndelangen](https://github.com/ndelangen)! - Fix repository metadata URL.

- [#299](https://github.com/storybookjs/addon-designs/pull/299) [`13bb222`](https://github.com/storybookjs/addon-designs/commit/13bb22202e1014d5be1f7d25c21a448924696f42) Thanks [@ndelangen](https://github.com/ndelangen)! - Add Storybook 10.5 and 10.6 canary peer dependency support.

- [#299](https://github.com/storybookjs/addon-designs/pull/299) [`13bb222`](https://github.com/storybookjs/addon-designs/commit/13bb22202e1014d5be1f7d25c21a448924696f42) Thanks [@ndelangen](https://github.com/ndelangen)! - Add npm provenance and support Storybook canary releases.

## v11.1.1 (Wed Dec 31 2025)

#### 🐛 Bug Fix

- fix(types): make accessToken optional in FigspecConfig [#283](https://github.com/storybookjs/addon-designs/pull/283) ([@ciallo-agent](https://github.com/ciallo-agent))

#### Authors: 1

- Ciallo ⸜(｡˃ ᵕ ˂ )⸝♡ ([@ciallo-agent](https://github.com/ciallo-agent))

---

## v11.1.0 (Sun Dec 07 2025)

#### 🚀 Enhancement

- Upgrade figspec to v2 [#280](https://github.com/storybookjs/addon-designs/pull/280) ([@pocka](https://github.com/pocka))

#### Authors: 1

- Shota FUJI ([@pocka](https://github.com/pocka))

---

## v11.0.3 (Wed Nov 26 2025)

#### 🐛 Bug Fix

- Add optimizeViteDeps function to enhance dependency optimization in preset.ts [#279](https://github.com/storybookjs/addon-designs/pull/279) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 1

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v11.0.2 (Mon Nov 24 2025)

#### 🐛 Bug Fix

- Fix loading the preset when absolute path is provided [#278](https://github.com/storybookjs/addon-designs/pull/278) ([@valentinpalkovic](https://github.com/valentinpalkovic))

#### Authors: 1

- Valentin Palkovic ([@valentinpalkovic](https://github.com/valentinpalkovic))

---

## v11.0.1 (Wed Oct 29 2025)

#### 🐛 Bug Fix

- Update peerDependencies for storybook 10.1 beta compatibility [#276](https://github.com/storybookjs/addon-designs/pull/276) ([@ndelangen](https://github.com/ndelangen))

#### Authors: 1

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))

---

## v11.0.0 (Tue Oct 28 2025)

#### 💥 Breaking Change

- SB10 (ESM-only) [#272](https://github.com/storybookjs/addon-designs/pull/272) ([@roigiladi](https://github.com/roigiladi) [@ghengeveld](https://github.com/ghengeveld) [@pocka](https://github.com/pocka) [@ndelangen](https://github.com/ndelangen))

#### 🐛 Bug Fix

#### Authors: 5

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Kasper Peulen ([@kasperpeulen](https://github.com/kasperpeulen))
- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))
- Roi Giladi ([@roigiladi](https://github.com/roigiladi))
- Shota FUJI ([@pocka](https://github.com/pocka))

---

## v10.0.2 (Tue Jul 22 2025)

#### 🐛 Bug Fix

- feat(figma): migrate url to use embed kit v2 [#270](https://github.com/storybookjs/addon-designs/pull/270) ([@roigiladi](https://github.com/roigiladi))

#### Authors: 1

- Roi Giladi ([@roigiladi](https://github.com/roigiladi))

---

## v10.0.1 (Wed May 28 2025)

#### 🐛 Bug Fix

- Use Node.js 22 on CI [#265](https://github.com/storybookjs/addon-designs/pull/265) ([@valentinpalkovic](https://github.com/valentinpalkovic))
- Update versions to match released version [#264](https://github.com/storybookjs/addon-designs/pull/264) ([@valentinpalkovic](https://github.com/valentinpalkovic))

#### ⚠️ Pushed to `master`

- Upgrade to Storybook 9 ([@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Valentin Palkovic ([@valentinpalkovic](https://github.com/valentinpalkovic))

---

## v9.0.0 (Wed Apr 16 2025)

#### 💥 Breaking Change

- upgrade to sb9-alpha [#257](https://github.com/storybookjs/addon-designs/pull/257) ([@ndelangen](https://github.com/ndelangen))

#### 🐛 Bug Fix

- Release 9.0.0 [#263](https://github.com/storybookjs/addon-designs/pull/263) ([@ndelangen](https://github.com/ndelangen) [@valentinpalkovic](https://github.com/valentinpalkovic))
- Refactor imports to use `@storybook/addon-docs` instead of `@storybook/blocks` in various documentation files and update package dependencies to reflect this change. [#261](https://github.com/storybookjs/addon-designs/pull/261) ([@ndelangen](https://github.com/ndelangen))
- Add `@storybook/blocks` peerDep [#260](https://github.com/storybookjs/addon-designs/pull/260) ([@ndelangen](https://github.com/ndelangen))
- Remove deprecated Icon usage [#258](https://github.com/storybookjs/addon-designs/pull/258) ([@valentinpalkovic](https://github.com/valentinpalkovic))

#### Authors: 2

- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))
- Valentin Palkovic ([@valentinpalkovic](https://github.com/valentinpalkovic))

---

## v8.2.1 (Mon Mar 10 2025)

#### 🐛 Bug Fix

- Support React 19 [#256](https://github.com/storybookjs/addon-designs/pull/256) ([@marvinroger](https://github.com/marvinroger))

#### ⚠️ Pushed to `master`

- Fix lockfile ([@shilman](https://github.com/shilman))

#### Authors: 2

- Marvin ROGER ([@marvinroger](https://github.com/marvinroger))
- Michael Shilman ([@shilman](https://github.com/shilman))

---

## v8.2.0 (Wed Feb 12 2025)

#### 🚀 Enhancement

- Revert "Remove react peer dependency" [#255](https://github.com/storybookjs/addon-designs/pull/255) ([@valentinpalkovic](https://github.com/valentinpalkovic))

#### Authors: 1

- Valentin Palkovic ([@valentinpalkovic](https://github.com/valentinpalkovic))

---

## v8.1.0 (Thu Jan 30 2025)

#### 🚀 Enhancement

- Remove react peer dependency [#253](https://github.com/storybookjs/addon-designs/pull/253) ([@valentinpalkovic](https://github.com/valentinpalkovic))

#### Authors: 1

- Valentin Palkovic ([@valentinpalkovic](https://github.com/valentinpalkovic))

---

## v8.0.4 (Fri Nov 01 2024)

#### 🐛 Bug Fix

- Allow pre-releases [#248](https://github.com/storybookjs/addon-designs/pull/248) ([@kasperpeulen](https://github.com/kasperpeulen))

#### Authors: 1

- Kasper Peulen ([@kasperpeulen](https://github.com/kasperpeulen))

---

## v8.0.3 (Wed Jul 03 2024)

#### 🐛 Bug Fix

- Support for the new Figma share URL [#240](https://github.com/storybookjs/addon-designs/pull/240) ([@pocka](https://github.com/pocka) [@ghengeveld](https://github.com/ghengeveld))

#### Authors: 2

- Gert Hengeveld ([@ghengeveld](https://github.com/ghengeveld))
- Shota FUJI ([@pocka](https://github.com/pocka))

---

## v8.0.2 (Tue May 21 2024)

#### 🐛 Bug Fix

- Ignore auto generated CHANGELOG from formatting [#241](https://github.com/storybookjs/addon-designs/pull/241) ([@pocka](https://github.com/pocka))

#### Authors: 1

- Shota FUJI ([@pocka](https://github.com/pocka))

---

## v8.0.1 (Wed May 01 2024)

#### 🐛 Bug Fix

- Update package-lock file [#238](https://github.com/storybookjs/addon-designs/pull/238) ([@dazuku](https://github.com/dazuku))
- Set dependencies to avoid using legacy-peer-deps flag [#237](https://github.com/storybookjs/addon-designs/pull/237) ([@dazuku](https://github.com/dazuku))

#### Authors: 1

- Daniel Camilo Daza Díaz ([@dazuku](https://github.com/dazuku))

---

## v8.0.0 (Thu Mar 14 2024)

#### 💥 Breaking Change

- Upgrade to Storybook 8 [#232](https://github.com/storybookjs/addon-designs/pull/232) ([@JReinhold](https://github.com/JReinhold))

#### 🐛 Bug Fix

#### Authors: 3

- Jeppe Reinhold ([@JReinhold](https://github.com/JReinhold))
- Norbert de Langen ([@ndelangen](https://github.com/ndelangen))
- Shaun Evening ([@ShaunEvening](https://github.com/ShaunEvening))

---

## v7.0.5 (Sun Jan 07 2024)

#### 🐛 Bug Fix

- Formatting change to debug release flow [#225](https://github.com/storybookjs/addon-designs/pull/225) ([@shilman](https://github.com/shilman))
- Code formatting change to trigger release [#224](https://github.com/storybookjs/addon-designs/pull/224) ([@shilman](https://github.com/shilman))
- Correct module check to not throw an error [#190](https://github.com/storybookjs/addon-designs/pull/190) ([@smmccabe](https://github.com/smmccabe) [@yannbf](https://github.com/yannbf))
- Add `onCollapsedChange` prop for Doc Block [#217](https://github.com/storybookjs/addon-designs/pull/217) ([@pocka](https://github.com/pocka))
- Re-enable GitHub Pages deploy workflow [#213](https://github.com/storybookjs/addon-designs/pull/213) ([@pocka](https://github.com/pocka))
- Fix README badge URLs [#205](https://github.com/storybookjs/addon-designs/pull/205) ([@pocka](https://github.com/pocka))
- Update repository URL to storybookjs/addon-designs [#206](https://github.com/storybookjs/addon-designs/pull/206) ([@pocka](https://github.com/pocka))

#### 🏠 Internal

- Upgrade auto and add released plugin [#210](https://github.com/storybookjs/addon-designs/pull/210) ([@shilman](https://github.com/shilman))

#### 📝 Documentation

- Add more package.json keywords [#223](https://github.com/storybookjs/addon-designs/pull/223) ([@shilman](https://github.com/shilman))
- README: Fix main.js for 7.0+ [#222](https://github.com/storybookjs/addon-designs/pull/222) ([@shilman](https://github.com/shilman))
- Archive changelog and link addon changelog to root [#221](https://github.com/storybookjs/addon-designs/pull/221) ([@shilman](https://github.com/shilman))

#### Authors: 4

- Michael Shilman ([@shilman](https://github.com/shilman))
- Shawn McCabe ([@smmccabe](https://github.com/smmccabe))
- Shota FUJI ([@pocka](https://github.com/pocka))
- Yann Braga ([@yannbf](https://github.com/yannbf))

---

## v7.0.1 (Thu Aug 10 2023)

#### 🐛 Bug Fix

- Don't use key anymore for rendering addon [#207](https://github.com/storybookjs/addon-designs/pull/207) ([@kasperpeulen](https://github.com/kasperpeulen))

#### ⚠️ Pushed to `master`

- Create CODEOWNERS ([@valentinpalkovic](https://github.com/valentinpalkovic))

#### Authors: 2

- Kasper Peulen ([@kasperpeulen](https://github.com/kasperpeulen))
- Valentin Palkovic ([@valentinpalkovic](https://github.com/valentinpalkovic))

---

## v6.3.2 (Thu Jul 06 2023)

#### 🐛 Bug Fix

- Add Official Support for Storybook 7.0 [#192](https://github.com/storybookjs/addon-designs/pull/192) ([@thafryer](https://github.com/thafryer) [@Integrayshaun](https://github.com/Integrayshaun) [@shilman](https://github.com/shilman))
- Add auto release script [#198](https://github.com/storybookjs/addon-designs/pull/198) ([@shilman](https://github.com/shilman))
- Update usage link [#196](https://github.com/storybookjs/addon-designs/pull/196) ([@dlarroder](https://github.com/dlarroder))
- Update Docs & Demo link [#188](https://github.com/storybookjs/addon-designs/pull/188) ([@yaronuliel](https://github.com/yaronuliel))
- chore(deps): Bump decode-uri-component from 0.2.0 to 0.2.2 [#180](https://github.com/storybookjs/addon-designs/pull/180) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- chore(deps): Bump loader-utils from 1.4.1 to 1.4.2 [#176](https://github.com/storybookjs/addon-designs/pull/176) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- chore(deps): Bump loader-utils from 1.4.0 to 1.4.1 [#174](https://github.com/storybookjs/addon-designs/pull/174) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Fix support for Storybook 7.0.0-alpha [#173](https://github.com/storybookjs/addon-designs/pull/173) ([@interphased](https://github.com/interphased))
- fix: update storybook addons import for Storybook 7.0 [#160](https://github.com/storybookjs/addon-designs/pull/160) ([@yannbf](https://github.com/yannbf))
- chore(deps): Bump terser from 4.8.0 to 4.8.1 [#159](https://github.com/storybookjs/addon-designs/pull/159) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Do not destroy rendered contents on addon tab changes [#157](https://github.com/storybookjs/addon-designs/pull/157) ([@pocka](https://github.com/pocka))
- Add missing peer dependencies [#133](https://github.com/storybookjs/addon-designs/pull/133) ([@asmundg](https://github.com/asmundg))
- docs: Remove `withDesign` from docs and tests ([@pocka](https://github.com/pocka))

#### ⚠️ Pushed to `master`

- chore: Delete publish workflows ([@pocka](https://github.com/pocka))
- 7.0.0-beta.2 ([@pocka](https://github.com/pocka))
- chore: Add Storybook v7 to peer deps ([@pocka](https://github.com/pocka))
- 7.0.0-beta.1 ([@pocka](https://github.com/pocka))
- docs: Update CHANGELOG.md ([@pocka](https://github.com/pocka))
- docs: Update README ([@pocka](https://github.com/pocka))
- 7.0.0-beta.0 ([@pocka](https://github.com/pocka))
- feat: Add ErrorBoundary ([@pocka](https://github.com/pocka))
- style: Remove unused function parameter ([@pocka](https://github.com/pocka))
- fix: Prevent manager UI crashes when `type` is empty ([@pocka](https://github.com/pocka))
- 7.0.0-alpha.3 ([@pocka](https://github.com/pocka))
- docs: Update CHANGELOG ([@pocka](https://github.com/pocka))
- docs: Fix CHANGELOG formatting ([@pocka](https://github.com/pocka))
- 7.0.0-alpha.2 ([@pocka](https://github.com/pocka))
- feat: Sketch embeds ([@pocka](https://github.com/pocka))
- docs: Add alpha installation command ([@pocka](https://github.com/pocka))
- 7.0.0-alpha.1 ([@pocka](https://github.com/pocka))
- chore: Add code validity check workflow ([@pocka](https://github.com/pocka))
- chore: Format files ([@pocka](https://github.com/pocka))
- chore: Use default Prettier config ([@pocka](https://github.com/pocka))
- style: Format files ([@pocka](https://github.com/pocka))
- chore: Add `fmt` script ([@pocka](https://github.com/pocka))
- chore: Remove publishConfig.tag ([@pocka](https://github.com/pocka))
- docs: Add release manual ([@pocka](https://github.com/pocka))
- 7.0.0-alpha.0 ([@pocka](https://github.com/pocka))
- chore: Use wildcard for version specifier in internal packages ([@pocka](https://github.com/pocka))
- chore: Add react/react-dom to peerDependencies ([@pocka](https://github.com/pocka))
- misc: Update import path for Docs Blocks ([@pocka](https://github.com/pocka))
- feat: Requires Storybook@>=6.4 ([@pocka](https://github.com/pocka))
- chore: Upgrade devDependencies with config update ([@pocka](https://github.com/pocka))
- chore: Switch from Yarn v1 to npm v8 ([@pocka](https://github.com/pocka))
- chore: Upgrade Node.js version for development ([@pocka](https://github.com/pocka))
- chore: Upgrade ghpages action ([@pocka](https://github.com/pocka))
- chore: Upgrade and tidy Node.js action ([@pocka](https://github.com/pocka))
- chore: Upgrade checkout action ([@pocka](https://github.com/pocka))

#### Authors: 10

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Åsmund Grammeltvedt ([@asmundg](https://github.com/asmundg))
- Dale Larroder ([@dlarroder](https://github.com/dlarroder))
- Jarel Fryer ([@thafryer](https://github.com/thafryer))
- Michael Shilman ([@shilman](https://github.com/shilman))
- Ryan Kent ([@interphased](https://github.com/interphased))
- Shaun Evening ([@Integrayshaun](https://github.com/Integrayshaun))
- Shota FUJI ([@pocka](https://github.com/pocka))
- Yann Braga ([@yannbf](https://github.com/yannbf))
- Yaron Uliel ([@yaronuliel](https://github.com/yaronuliel))
