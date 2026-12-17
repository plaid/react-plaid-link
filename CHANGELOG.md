# Changelog

## Unreleased

- **Breaking:** Add a package `exports` map. Import from `react-plaid-link`;
  deep imports such as `react-plaid-link/dist/index.esm.js` no longer resolve.
  See the [migration guide](MIGRATION.md).
- Publish a native ES module build, `dist/index.mjs`, with `dist/index.d.mts`
  types. Node `import` and TypeScript `node16`/`nodenext` resolution now get
  ES modules, `require` keeps the CommonJS build, and bundlers use the ES
  module build for both.
- **Breaking:** Remove `dist/index.esm.js` and the `jsnext:main` field. The
  `module` field now points to `dist/index.mjs`.
- Build with Rollup 4.
- Remove the `browser` field so bundlers that prefer it over `module`, such as
  Vite and esbuild, use the ES module build instead of the UMD build. The UMD
  wrapper calls `require('react')`, which fails in ES module output when React
  is external.

## 5.0.0

See the [5.0.0 migration guide](MIGRATION.md) for required TypeScript updates.

- Allow `public_token` to be `null` in `onSuccess` callbacks for Link flows
  that do not create an Item.
- Replace the `exit(force)` signature with `exit({ force })` to match the Link
  Web SDK.
- Correct Layer submission types so phone number and date of birth must be
  submitted separately.
- Add stable Layer and Identity Match events.
- Add a complete Layer React example and integration guidance.
- Add explicit `usePlaidLink` return types and update callback metadata types
  to match the Link Web SDK.

## 4.2.0

- Add `cspNonce` to support nonce-based Content Security Policies on `usePlaidLink` and `PlaidEmbeddedLink` (partially fixes [#118](https://github.com/plaid/react-plaid-link/issues/118)).
- Fix iframe cleanup after successful Link completion (fixes [#325](https://github.com/plaid/react-plaid-link/issues/325)).
- Preserve the shared Link script while another hook is still loading (fixes [#268](https://github.com/plaid/react-plaid-link/issues/268)).
- Correct nullable `PlaidAccount` fields and add `class_type` (fixes [#377](https://github.com/plaid/react-plaid-link/issues/377)).
- Correct the `onSuccess` callback documentation (fixes [#397](https://github.com/plaid/react-plaid-link/issues/397)).
- Correct the documented `receivedRedirectUri` type (fixes [#398](https://github.com/plaid/react-plaid-link/issues/398)).
- Document invalid Link token recovery and refresh README examples and links (fixes [#258](https://github.com/plaid/react-plaid-link/issues/258)).

## 4.1.1 

- Fix build issue from version 4.1.0

## 4.1.0 (do not use)

- Add `date_of_birth` to handler.submit

## 4.0.1

- Fixed bug/regression when unmounting while Link script is loading

## 4.0.0 (do not use)

- Update peer dependencies to allow React 19
- Remove react-script-hook dependency, it is now forked into this package
- Remove Web3-related code

## 3.6.1

- Update react-script-hook version to make peer dependencies work better for React 18

## 3.6.0

- Fixed an issue that can occur when unmounting the usePlaidLink hook before the underlying script tag is loaded

## 3.5.2

- Fix rerender issue with PlaidEmbeddedLink
- Add support for handler.submit

## 3.5.1

- Fix build issue from version 3.5.0

## 3.5.0 (do not use)

Do not use version 3.5.0 because this version contains a build issue.

- Add support for Plaid embedded Link, an experimental feature [#320](https://github.com/plaid/react-plaid-link/pull/320)

## 3.4.1

- Add missing events to `PlaidLinkStableEvent` [#310](https://github.com/plaid/react-plaid-link/pull/310)
- Update function return types for `usePlaidLink` [#312](https://github.com/plaid/react-plaid-link/pull/312)
- Update early return condition in `usePlaidLink` for possible inputs [#316](https://github.com/plaid/react-plaid-link/pull/316)

## 3.4.0

- Add APIs for [Wallet Onboard](https://plaid.com/docs/wallet-onboard/) [#283](https://github.com/plaid/react-plaid-link/pull/283)

## 3.3.2

- Add `transfer_status` to `PlaidLinkOnSuccessMetadata` type [#252](https://github.com/plaid/react-plaid-link/pull/252)
- Allow React 18 in `peerDependencies` [#256](https://github.com/plaid/react-plaid-link/pull/256)

## 3.3.1

- Fix `usePlaidLink` hook for legacy `publicKey` config [#247](https://github.com/plaid/react-plaid-link/pull/247)
- Bump `react-script-hook` dependency to 1.6.0 to fix script loading bug [#246](https://github.com/plaid/react-plaid-link/pull/246)

## 3.3.0

Allow `token` to be `null` in `usePlaidLink` config [#197](https://github.com/plaid/react-plaid-link/pull/197)

## 3.2.2

- Bump react-script-hook to 1.5.0 to fix 'error loading plaid' msg (#217)

## 3.2.1

- (Internal) Fix invalid registry URLs in `yarn.lock`

## 3.2.0

- Improve TypeScript types (may cause minor TS errors)

## 3.1.1

- Allow React 17 in `peerDependencies` (#171)

## 3.1.0

- Ensure Link is destroyed correctly (#146)
- Export `PlaidLinkOptions` typescript types (#134)
- (Internal) Bump node-fetch from 2.6.0 to 2.6.1 (#136)
- (Internal) Bump elliptic from 6.5.2 to 6.5.3 (#127)
- (Internal) Bump lodash from 4.17.15 to 4.17.19 (#124)
- Fix a bug with the usePlaidLink `ready` state (#163)

## 3.0.0

- Add Link token options to initialization and move onEvent types to their own interface. (#116)

## 2.2.3

- (Internal) Bump websocket-extensions from 0.1.3 to 0.1.4 (#114)

## 2.2.2

- Ensure Plaid link-initialize.js is embedded only once (#109)
- Config `product` prop updates should refresh instance on change (#104)

## 2.2.1

- (Internal) Bump yarn.lock dependencies for react-script-hook version bump (#99)

## 2.2.0

- Pull in version 1.0.17 of react-script-hook (#97)
  - Fix race condition between script load and rerenders ([react-script-hook#10](https://github.com/hupe1980/react-script-hook/pull/10))

## 2.1.0

- Allows public_key to be optional if a token is provided (#95)
- Fix `token` initialization (#95)
- Use the new link handler `.destroy()` method instead of custom internal method (#95)

## 2.0.3

- Add `accountSubtypes` prop to configuration options (#91)

## 2.0.2

- Fix `publicKey` prop and auto-generate PropTypes for React component (#87)

## 2.0.1

- Add `className` prop to `PlaidLink` React component (#83)
- Add `type=button` to `PlaidLink` React component (#83)

## 2.0.0

#### New

- Add `usePlaidLink` hook for simpler and more configurable use-cases
- Add Typescript support
- Add Storybook support
- Improve and simplify examples (located at `./examples`)
- Simplify `PlaidLink` HOC internals and import

#### Breaking changes

- Remove support for React versions below `<16.8.x`
- For the `PlaidLink` button component, we've removed the default import:

##### Before:

```jsx
import PlaidLink from 'react-plaid-link';
```

##### After

```jsx
import { PlaidLink } from 'react-plaid-link';
```
