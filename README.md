# toOrdinal

# Install

```
npm install toOrdinal
```

or for pnpm

```
pnpm add toOrdinal
```

# Usage

**ESM**

```js
import { toOrdinal, toOrdinalSuffix } from 'toOrdinal';
```

**CJS**

```js
const { toOrdinal, toOrdinalSuffix } = require('toOrdinal');
```

**Example**

```js
console.log(toOrdinal(1)); // 1st
console.log(toOrdinal(2)); // 2nd
console.log(toOrdinal(3)); // 3rd
console.log(toOrdinal(4)); // 4th
```

**Example**

```js
console.log(toOrdinal(1, (s) => s.toUpperCase())); // 1ST;
```

**Example**

```js
console.log(toOrdinalSuffix(1)) // st;
```
