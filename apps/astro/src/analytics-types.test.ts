import Analytics, {
  type AnalyticsProps,
  type BeforeSend,
  type BeforeSendEvent,
} from '@vercel/analytics/astro';

const props: AnalyticsProps = { mode: 'development' };
const beforeSend: BeforeSend = (event: BeforeSendEvent) => event;
// @ts-expect-error -- only the three supported modes are accepted
const invalidProps: AnalyticsProps = { mode: 'invalid' };

void [Analytics, props, beforeSend, invalidProps];
