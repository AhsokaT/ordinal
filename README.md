# toOrdinal

# Install

```
npm i @ahsoka/ordinal
```

or for pnpm

```
pnpm add @ahsoka/ordinal
```

# Usage

**ESM**

```js
import { ordinal, ordinalSuffix } from '@ahsoka/ordinal';
```

**CJS**

```js
const { ordinal, ordinalSuffix } = require('@ahsoka/ordinal');
```

**Example**

```js
console.log(ordinal(1)); // 1st
console.log(ordinal(2)); // 2nd
console.log(ordinal(3)); // 3rd
console.log(ordinal(4)); // 4th
```

**Example**

```js
console.log(ordinal(1, (s) => s.toUpperCase())); // 1ST;
```

**Example**

```js
console.log(ordinalSuffix(1)); // st;
```
