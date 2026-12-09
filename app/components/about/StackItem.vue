<script setup lang="ts">
import type { PropType } from 'vue'
import { NuxtLink } from '#components'
import type { Stack } from '~/types/Stack'

const props = defineProps({
  item: {
    type: Object as PropType<Stack>,
    required: true,
  },
  size: {
    type: String,
    default: 'size-8',
    required: false,
  },
  btnCSS: {
    type: String,
    default: 'p-6',
    required: false,
  },
})

// Brand SVGs carry their own colours only in the *-color variants; the rest
// are monochrome and inherit text-main. Guarded against a missing logo so an
// icon-only tile cannot throw on .includes().
const coloured = computed(() => !!props.item.logo?.includes('Color'))

// A tile with neither a logo nor an icon would render an empty box, so it
// falls back to a neutral mark rather than nothing.
const icon = computed(() => props.item.icon ?? 'lucide:circle-dot')

// Only real destinations become links. A capability tile - "Domains & DNS" -
// has nowhere honest to point, so it renders as a plain tile instead of a
// link to somebody else's homepage.
const isLink = computed(() => !!props.item.link)
</script>

<template>
  <UTooltip :text="item.name">
    <SpotlightCard
      white
      :class="btnCSS"
      data-animate
    >
      <component
        :is="isLink ? NuxtLink : 'div'"
        :to="item.link"
        :target="isLink ? '_blank' : undefined"
        :rel="isLink ? 'noopener noreferrer' : undefined"
        :aria-label="isLink ? item.name + ' link' : item.name"
        class="flex gap-2"
      >
        <component
          :is="item.logo"
          v-if="item.logo"
          class="text-main"
          :class="[size, coloured ? '' : 'text-main']"
          :font-controlled="false"
          :alt="item.name + ' logo'"
          :filled="coloured"
          :aria-label="item.name + ' logo'"
        />
        <UIcon
          v-else
          :name="icon"
          :class="size"
          class="text-main"
          :aria-label="item.name"
        />
      </component>
    </SpotlightCard>
  </UTooltip>
</template>
