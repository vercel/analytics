// Astro files are copied to dist, where tsup generates index.d.ts from generic.ts.
// Expose the same types when checking those files in the source tree.
export type { AnalyticsProps, BeforeSend, BeforeSendEvent } from './generic';
