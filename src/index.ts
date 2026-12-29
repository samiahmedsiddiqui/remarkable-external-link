import * as types from '../types/index.d';
import detectExternalLink from 'detect-external-link';
import { Remarkable } from 'remarkable';

/**
 * Escapes a value for use inside a double-quoted HTML attribute.
 * @param value The value.
 * @returns The escaped value.
 */
function escapeAttribute(value: string): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export default function remarkableExternalLink (md: Remarkable, options?: types.configOptions): void {
  const defaultOptions: types.defaultOptions = {
    'rel': 'noopener',
    'target': '_blank',
    'externalOnly': true,
  };
  const defaultOpenRender = md.renderer.rules.link_open;
  const defaultCloseRender = md.renderer.rules.link_close;

  const finalConfig: types.configOptions = Object.assign({}, defaultOptions, options || {});

  // whether each open link is external, kept per Remarkable instance
  const linkExternalStack: Array<boolean> = [];

  const externalLinkConfig: types.detectExternalLinkConfig = {
    hosts: [],
  };

  if (finalConfig.hosts) {
    externalLinkConfig.hosts = finalConfig.hosts;
  }
  /**
   * @deprecated Since version 1.1.0. Will be removed in later version of 2.0.0.
   * Use `hosts` instead.
   */
  else if (finalConfig.host) {
    externalLinkConfig.hosts = [finalConfig.host];
  }

  const attributes = ' target="' + escapeAttribute(finalConfig.target as string) + '" rel="' + escapeAttribute(finalConfig.rel as string) + '"';

  md.renderer.rules.link_open = function (tokens: Remarkable.LinkOpenToken[], idx: number, ...args: []) {
    let result = defaultOpenRender(tokens, idx, ...args);
    let externalLink = false;

    if (tokens[idx] && tokens[idx].href) {
      const urlHref = tokens[idx].href;

      if (detectExternalLink(urlHref, externalLinkConfig)) {
        result = result.replace('>', attributes + '>');
        externalLink = true;
      }
    }

    linkExternalStack.push(externalLink);
    if (externalLink || !finalConfig.externalOnly) {
      result = (finalConfig.beforeLink || '') + result + (finalConfig.beforeLinkText || '');
    }

    return result;
  };

  md.renderer.rules.link_close = function (tokens, idx, ...args) {
    let result = defaultCloseRender(tokens, idx, ...args);

    const externalLink = linkExternalStack.pop();
    if (externalLink || !finalConfig.externalOnly) {
      result = (finalConfig.afterLinkText || '') + result + (finalConfig.afterLink || '');
    }

    return result;
  };
}
