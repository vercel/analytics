import { afterEach, describe, expect, it, vi } from 'vitest';
import { getBasePath, getConfigString, useRoute } from './utils';

const { useSearchParams } = vi.hoisted(() => ({
  useSearchParams: vi.fn<() => URLSearchParams | null>(),
}));

vi.mock('next/navigation.js', () => ({
  useParams: () => ({}),
  usePathname: () => '/posts/123',
  useSearchParams,
}));

describe('useRoute()', () => {
  it('keeps the pathname when search params are unavailable', () => {
    useSearchParams.mockReturnValueOnce(null);
    expect(useRoute()).toEqual({ route: '/posts/123', path: '/posts/123' });
  });

  it('still falls back to search params for the Pages Router', () => {
    useSearchParams.mockReturnValueOnce(new URLSearchParams('id=123'));
    expect(useRoute()).toEqual({ route: '/posts/[id]', path: '/posts/123' });
  });
});

const processSave = { ...process };
const envSave = { ...process.env };

afterEach(() => {
  global.process = { ...processSave };
  process.env = { ...envSave };
});

describe('getBasePath()', () => {
  it('returns null without process', () => {
    // @ts-expect-error -- yes, we want to completely drop process for this test!!
    global.process = undefined;
    expect(getBasePath()).toBeUndefined();
  });

  it('returns null without process.env', () => {
    // @ts-expect-error -- yes, we want to completely drop process.env for this test!!
    process.env = undefined;
    expect(getBasePath()).toBeUndefined();
  });

  it('returns basepath set for Nextjs', () => {
    const basepath = `/_vercel-${Math.random()}/insights`;
    process.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH = basepath;
    expect(getBasePath()).toBe(basepath);
  });
});

describe('getConfigString()', () => {
  it('returns null without process', () => {
    // @ts-expect-error -- yes, we want to completely drop process for this test!!
    global.process = undefined;
    expect(getConfigString()).toBeUndefined();
  });

  it('returns null without process.env', () => {
    // @ts-expect-error -- yes, we want to completely drop process.env for this test!!
    process.env = undefined;
    expect(getConfigString()).toBeUndefined();
  });

  it('returns configuration string set for CRA', () => {
    const config = JSON.stringify({
      analytics: {
        viewEndpoint: `/_vercel-${Math.random()}`,
        eventEndpoint: `/hfi/${Math.random()}`,
        sessionEndpoint: `/_sessions-${Math.random()}`,
      },
    });
    process.env.NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG = config;
    expect(getConfigString()).toBe(config);
  });
});
