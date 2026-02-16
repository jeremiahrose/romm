<script setup lang="ts">
import { useAssetPath } from "@/composables/useAssetPath";

const { asset } = useAssetPath();

withDefaults(
  defineProps<{
    slug: string;
    name?: string;
    fsSlug?: string;
    size?: number;
    rounded?: number;
  }>(),
  { name: "", fsSlug: "", size: 40, rounded: 0 },
);
</script>

<template>
  <v-avatar
    variant="text"
    :size="size"
    :rounded="rounded"
    :title="name || slug"
  >
    <v-img :src="asset(`/assets/platforms/${(fsSlug || slug).toLowerCase()}.svg`)">
      <template #error>
        <v-img :src="asset(`/assets/platforms/${(fsSlug || slug).toLowerCase()}.ico`)">
          <template #error>
            <v-img :src="asset(`/assets/platforms/${slug.toLowerCase()}.svg`)">
              <template #error>
                <v-img :src="asset(`/assets/platforms/${slug.toLowerCase()}.ico`)">
                  <template #error>
                    <v-img :src="asset('/assets/platforms/default.ico')" />
                  </template>
                </v-img>
              </template>
            </v-img>
          </template>
        </v-img>
      </template>
    </v-img>
  </v-avatar>
</template>
