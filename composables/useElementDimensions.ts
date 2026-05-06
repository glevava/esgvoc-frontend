import type { ShallowRef } from "vue";

export function useElementDimensions(
  element: ShallowRef<HTMLElement | null>,
  zoom: Ref<number>,
  {
    defaultWidth,
    defaultHeight,
  }: { defaultWidth: number; defaultHeight: number },
) {
  const width = ref(defaultWidth);
  const height = ref(defaultHeight);
  const observer = new ResizeObserver(() => {
    const dimensions = element.value!.getBoundingClientRect();
    width.value = dimensions ? dimensions.width / zoom.value : defaultWidth;
    height.value = dimensions ? dimensions.height / zoom.value : defaultHeight;
  });
  onMounted(() => {
    const dimensions = element.value!.getBoundingClientRect();
    width.value = dimensions ? dimensions.width / zoom.value : defaultWidth;
    height.value = dimensions ? dimensions.height / zoom.value : defaultHeight;
    if (element.value) {
      observer.observe(element.value!);
    }
  });
  onUnmounted(() => {
    observer.disconnect();
  });
  return { width, height };
}
