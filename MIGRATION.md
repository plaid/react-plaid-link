# Migrating to 6.0.0

Version 6.0.0 adds a package `exports` map. The public API is unchanged.

## Import from the package root

Only `react-plaid-link` and `react-plaid-link/package.json` resolve. Replace
deep imports into `dist` with the package root, which exports the same
components, hooks, and types:

```ts
// Before
import { usePlaidLink } from 'react-plaid-link/dist/index.esm.js';

// After
import { usePlaidLink } from 'react-plaid-link';
```

Remove bundler aliases that point `react-plaid-link` at
`dist/index.esm.js`. Bundlers now resolve the ES module build on their own.

# Migrating to 5.0.0

Version 5.0.0 corrects public TypeScript definitions to match the Link Web SDK.
Runtime behavior is unchanged.

## Handle nullable public tokens

The `public_token` passed to `onSuccess` is now typed as `string | null`. Check
for `null` before using it in flows that do not create an Item:

```tsx
const onSuccess: PlaidLinkOnSuccess = (publicToken, metadata) => {
  if (publicToken) {
    exchangePublicToken(publicToken);
  }
};
```

Item-based flows continue to return a public token.

## Pass exit options as an object

Replace the legacy boolean argument:

```tsx
exit(true);
```

with the Link Web SDK options object:

```tsx
exit({ force: true });
```

Call `exit()` without arguments for a graceful exit.

## Submit Layer phone number and date of birth separately

Submit a phone number first:

```tsx
submit({ phone_number: '+14155550123' });
```

After receiving `LAYER_NOT_AVAILABLE`, submit date of birth separately:

```tsx
submit({ date_of_birth: '1975-01-18' });
```

Do not include both fields or use `null` placeholders in the same submission.

## Create handlers before calling handler methods

The global `window.Plaid` type no longer includes handler methods. Create a
handler before calling `open`, `submit`, `exit`, or `destroy`:

```tsx
const handler = window.Plaid.create(config);
handler.open();
```

Applications using `usePlaidLink` do not need to create a handler directly.

## Update strict metadata handling

The corrected callback types include additional event metadata fields and
nullable `display_message` and `transfer_status` values. Add null checks where
needed and update any manually constructed callback metadata used in tests.
