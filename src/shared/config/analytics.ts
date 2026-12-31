const counterIdFromEnv: unknown = import.meta.env.PUBLIC_YM_COUNTER_ID;

export const ymCounterId =
  typeof counterIdFromEnv === 'string' && counterIdFromEnv.trim().length > 0
    ? counterIdFromEnv.trim()
    : '116543032';
