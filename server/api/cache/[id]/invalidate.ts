export default defineEventHandler(async (event) => {
  const cache = useStorage("cache");
  const cacheKey = event.context.params!["id"];
  console.log(cacheKey);
  cache.setItem(`cache:${cacheKey}:timestamp`, null);

  // Return null to send a 204, No Content response
  return null;
});
