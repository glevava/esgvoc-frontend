export async function useCachedValue<
  T extends null | string | number | boolean | object,
>(
  cacheKey: string,
  fn: () => Promise<T>,
  options: { cacheDuration: number },
): Promise<{ value: T; timestamp: number }> {
  if (import.meta.env.DISABLE_CACHE !== undefined) {
    console.info("DISABLE_CACHE is defined, bypassing cache.");
    return { value: await fn(), timestamp: Date.now() };
  }
  const cache = useStorage("cache");

  // Get timestamp at which cache was last updated (or null if it was never updated)
  const cacheTimestamp = await cache.getItem<number>(
    `cache:${cacheKey}:timestamp`,
  );
  const nowTimestamp = Date.now();

  let cacheExpired = false;

  if (cacheTimestamp === null) {
    cacheExpired = true;
  } else {
    const elapsedTimeSinceLastComputation = nowTimestamp - cacheTimestamp;
    cacheExpired = elapsedTimeSinceLastComputation > options.cacheDuration;
  }

  let data: T;
  let dataTimestamp: number;
  if (cacheExpired) {
    dataTimestamp = nowTimestamp;
    await cache.setItem<number>(`cache:${cacheKey}:timestamp`, nowTimestamp);
    data = await fn();
    await cache.setItem<T>(`cache:${cacheKey}:data`, data);
  } else {
    dataTimestamp = cacheTimestamp!;
    data = (await cache.getItem<T>(`cache:${cacheKey}:data`))!;
  }
  return { value: data, timestamp: dataTimestamp };
}
