// npm run new-post -- "My title" 2027-01-10T09:00
import fs from 'node:fs';

const [title, when] = process.argv.slice(2);
if (!title) {
  console.error('Usage: npm run new-post -- "My title" [2027-01-10T09:00]');
  process.exit(1);
}
if (when && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(when)) {
  console.error('The date must look like 2027-01-10T09:00 (Morocco time)');
  process.exit(1);
}
const slug = title.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!slug) {
  console.error('The title needs at least one latin letter or digit, to build the address');
  process.exit(1);
}
const file = `content/blog/${slug}.mdx`;
if (fs.existsSync(file)) {
  console.error(`${file} already exists`);
  process.exit(1);
}
const publishAt = when ? `${when}:00+01:00` : new Date().toISOString();
fs.writeFileSync(
  file,
  `---
title: ${JSON.stringify(title)}
excerpt: ""
publishAt: ${publishAt}
category: "Tech & Projects"
tags: []
---

Write here.
`
);
console.log(`${file}\npublishes at ${publishAt}`);
