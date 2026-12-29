import { Remarkable } from 'remarkable';

export default function remarkableExternalLink (md: Remarkable, options?: configOptions): void;

export type detectExternalLinkConfig = {
  hosts: string[];
};

export type configOptions = {
  hosts?: string[];
  /** @deprecated Use `hosts` instead. */
  host?: string;
  target?: string;
  rel?: string;
  externalOnly?: boolean;
  beforeLink?: string;
  beforeLinkText?: string;
  afterLinkText?: string;
  afterLink?: string;
};

export type defaultOptions = {
  rel: string;
  target: string;
  externalOnly: boolean;
};
