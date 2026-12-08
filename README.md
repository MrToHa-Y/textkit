# textkit

Small text utilites for JavaScript: slugify and truncate.

This repository is a playground for testing PRism on real pull requests.

## Usage

```js
import { slugify, truncate } from "./src/index.js"

slugify("Hello, World!")
truncate("A long sentence", 8)
```

## Tests

```bash
npm test
```
