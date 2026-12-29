"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = remarkableExternalLink;
const detect_external_link_1 = __importDefault(require("detect-external-link"));
function escapeAttribute(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}
function remarkableExternalLink(md, options) {
    const defaultOptions = {
        'rel': 'noopener',
        'target': '_blank',
        'externalOnly': true,
    };
    const defaultOpenRender = md.renderer.rules.link_open;
    const defaultCloseRender = md.renderer.rules.link_close;
    const finalConfig = Object.assign({}, defaultOptions, options || {});
    const linkExternalStack = [];
    const externalLinkConfig = {
        hosts: [],
    };
    if (finalConfig.hosts) {
        externalLinkConfig.hosts = finalConfig.hosts;
    }
    else if (finalConfig.host) {
        externalLinkConfig.hosts = [finalConfig.host];
    }
    const attributes = ' target="' + escapeAttribute(finalConfig.target) + '" rel="' + escapeAttribute(finalConfig.rel) + '"';
    md.renderer.rules.link_open = function (tokens, idx, ...args) {
        let result = defaultOpenRender(tokens, idx, ...args);
        let externalLink = false;
        if (tokens[idx] && tokens[idx].href) {
            const urlHref = tokens[idx].href;
            if ((0, detect_external_link_1.default)(urlHref, externalLinkConfig)) {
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
