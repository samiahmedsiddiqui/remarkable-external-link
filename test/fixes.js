'use strict';

const { Remarkable } = require('remarkable');
const assert = require('node:assert');
const { describe, it } = require('node:test');
const remarkableExternalLink = require('../index').default;

describe('Fixes', () => {
  it('works without options, using the defaults', () => {
    const md = new Remarkable();

    md.use(remarkableExternalLink);

    assert.strictEqual(md.render('[Google](https://google.com) and [Docs](/docs/)'), '<p><a href="https://google.com" target="_blank" rel="noopener">Google</a> and <a href="/docs/">Docs</a></p>\n');
  });

  it('escapes the target and rel values', () => {
    const md = new Remarkable();

    md.use(remarkableExternalLink, { 'target': '_blank" onclick="alert(1)', 'rel': 'noopener <x>' });

    assert.strictEqual(md.render('[Google](https://google.com)'), '<p><a href="https://google.com" target="_blank&quot; onclick=&quot;alert(1)" rel="noopener &lt;x&gt;">Google</a></p>\n');
  });

  it('keeps each Remarkable instance separate', () => {
    const external = new Remarkable();
    const all = new Remarkable();

    external.use(remarkableExternalLink, { 'hosts': ['https://example.com'], 'beforeLink': '[', 'afterLink': ']' });
    all.use(remarkableExternalLink, { 'hosts': ['https://example.com'], 'externalOnly': false, 'beforeLink': '(', 'afterLink': ')' });

    assert.strictEqual(external.render('[A](https://google.com)'), '<p>[<a href="https://google.com" target="_blank" rel="noopener">A</a>]</p>\n');
    assert.strictEqual(all.render('[B](https://example.com/page)'), '<p>(<a href="https://example.com/page">B</a>)</p>\n');
  });

  it('leaves mailto, anchor and relative links alone', () => {
    const md = new Remarkable();

    md.use(remarkableExternalLink, { 'hosts': ['https://example.com'] });

    assert.strictEqual(md.render('[m](mailto:a@b.com) [h](#top) [r](/docs/)'), '<p><a href="mailto:a@b.com">m</a> <a href="#top">h</a> <a href="/docs/">r</a></p>\n');
  });

  it('treats protocol-relative links to other hosts as external', () => {
    const md = new Remarkable();

    md.use(remarkableExternalLink, { 'hosts': ['https://example.com'] });

    assert.strictEqual(md.render('[p](//google.com)'), '<p><a href="//google.com" target="_blank" rel="noopener">p</a></p>\n');
  });
});
