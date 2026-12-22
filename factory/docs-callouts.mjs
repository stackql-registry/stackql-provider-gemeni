#!/usr/bin/env node
// Insert the caution blocks listed in factory/docs-callouts.yaml into the
// generated service and resource pages.
//
//   node factory/docs-callouts.mjs --docs-dir website/docs --callouts factory/docs-callouts.yaml
//
// Runs in `npm run docgen` after scrub-docs (docgen rewrites
// website/docs/services on every run, so the blocks are re-applied each
// time). The block goes after the page's lead sentence: before the
// ":::info[Service Summary]" block on a service index page, before
// "## Overview" on a resource page. Idempotent; fails when a target page or
// its anchor is missing, so a renamed service or resource cannot drop a
// callout silently.

import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

function argOf(flag) {
  const i = process.argv.indexOf(flag);
  if (i < 0 || !process.argv[i + 1]) {
    console.error(`docs-callouts: ${flag} is required`);
    process.exit(1);
  }
  return process.argv[i + 1];
}

const docsDir = argOf('--docs-dir');
const { callouts = [] } = yaml.load(fs.readFileSync(argOf('--callouts'), 'utf8')) || {};
const servicesDir = path.join(docsDir, 'services');
const ANCHORS = ['\n:::info[Service Summary]', '\n## Overview'];

function pagesFor(target) {
  const [service, resource] = target.split('/');
  const serviceDir = path.join(servicesDir, service);
  if (!fs.existsSync(path.join(serviceDir, 'index.md'))) {
    throw new Error(`no service page for '${target}' (${serviceDir})`);
  }
  if (resource) {
    const page = path.join(serviceDir, resource, 'index.md');
    if (!fs.existsSync(page)) throw new Error(`no resource page for '${target}' (${page})`);
    return [page];
  }
  const resourcePages = fs
    .readdirSync(serviceDir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => path.join(serviceDir, e.name, 'index.md'))
    .filter((p) => fs.existsSync(p));
  return [path.join(serviceDir, 'index.md'), ...resourcePages];
}

let inserted = 0;
let present = 0;
for (const { target, title, text } of callouts) {
  if (!target || !title || !text) throw new Error(`callout needs target, title and text: ${JSON.stringify({ target, title })}`);
  const block = `:::caution[${title}]\n\n${text.trim()}\n\n:::\n`;
  for (const page of pagesFor(target)) {
    const content = fs.readFileSync(page, 'utf8');
    if (content.includes(block)) {
      present++;
      continue;
    }
    const at = Math.min(...ANCHORS.map((a) => content.indexOf(a)).filter((i) => i >= 0));
    if (!Number.isFinite(at)) throw new Error(`no anchor (${ANCHORS.map((a) => a.trim()).join(' / ')}) in ${page}`);
    fs.writeFileSync(page, `${content.slice(0, at)}\n${block}${content.slice(at)}`);
    inserted++;
  }
}
console.log(`docs-callouts: ${callouts.length} callout(s), ${inserted} page(s) updated, ${present} already present`);
