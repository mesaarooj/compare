export type SearchParams = Record<string, string | string[] | undefined>;

export function getFirstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function getPageParam(value: string | string[] | undefined, fallback = 1) {
  const parsed = Number(getFirstParam(value));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function getBooleanParam(value: string | string[] | undefined) {
  const normalized = getFirstParam(value);
  return normalized === 'true' || normalized === '1' || normalized === 'on';
}

export function toQueryObject(
  params: Record<string, string | undefined>,
): Record<string, string> {
  return Object.entries(params).reduce<Record<string, string>>((acc, [key, value]) => {
    if (value) {
      acc[key] = value;
    }
    return acc;
  }, {});
}
