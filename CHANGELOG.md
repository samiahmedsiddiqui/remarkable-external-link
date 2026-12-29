# remarkable-external-link changelog

## 2.3.0 - Dec 29, 2026

### Fix

- The plugin works without options (`md.use(remarkableExternalLink)`) instead of throwing an error.
- `target` and `rel` values are escaped, so a quote in them can't break out of the attribute.
- TypeScript: `hosts` is a list of strings and `options` is optional.
- Each Remarkable instance keeps its own state, so instances with different options can't affect each other.

### Maintenance

- Updated `detect-external-link` to 2.0.1 and the development tools (ESLint 10, TypeScript 5.9, tsd 0.33), moved the tests to Node.js's built-in test runner and removed the old Travis CI and AppVeyor setup.
- Package details now point to TrunkCode.
- Requires Node.js 18 or newer.

## 2.2.1 - Aug 25, 2023

### Bug

- Resolve Protocol relative URL issue

## 2.2.0 - Jul 26, 2023

### Enhancement

- Use other package for external link detection

## 2.1.0 - Feb 04, 2022

### Enhancements

- Ability to insert Text/HTML inside and/or outside a link
- Change `rel` default value from `nofollow noreferrer noopener` to `noopener`

## 2.0.0 - May 04, 2021

### Enhancement

- Migrated from `JS` to `TS`

## 1.1.0 - Dec 09, 2020

### Enhancements

- Introduced `hosts` argument (Now no. of domains/subdomains can be added, `host` argument is deprecated in favor of this)
- Used Remarkable token instead of Regex

## 1.0.0 - Apr 27, 2020

- Initial Release
