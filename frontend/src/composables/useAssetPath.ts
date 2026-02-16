import { getUrlSubpath } from "@/utils/config";

/**
 * Composable for handling asset paths with URL subpath support.
 * Use this in components that reference static assets like images, videos, etc.
 *
 * @example
 * ```vue
 * <script setup>
 * import { useAssetPath } from "@/composables/useAssetPath";
 * const { asset } = useAssetPath();
 * </script>
 *
 * <template>
 *   <img :src="asset('/assets/logo.png')" />
 * </template>
 * ```
 */
export function useAssetPath() {
  const subpath = getUrlSubpath();

  /**
   * Prepend the URL subpath to an asset path.
   * @param path - The asset path (e.g., "/assets/logo.png")
   * @returns The full path with subpath prefix (e.g., "/romm/assets/logo.png")
   */
  const asset = (path: string): string => {
    if (!subpath) return path;
    if (path.startsWith("/")) {
      return `${subpath}${path}`;
    }
    return `${subpath}/${path}`;
  };

  return { asset };
}

export default useAssetPath;
