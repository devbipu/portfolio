<script setup lang="ts">
import type { PropType } from 'vue'
import type { Project } from '~/types/Project'

defineProps({
  project: {
    type: Object as PropType<Project>,
    required: true,
  },
})

// The card no longer navigates anywhere itself. It asks the owning page to
// open the shared detail modal, which is what makes the external site one
// deliberate click inside the modal rather than the card's only behaviour.
const emit = defineEmits<{ select: [project: Project] }>()

const img = useImage()
</script>

<template>
  <button
    type="button"
    :aria-label="`${project.name} - ${$t('works.open_details')}`"
    class="group relative flex w-full cursor-pointer flex-col gap-1 rounded-lg border border-white/10 bg-zinc-900/80 p-1 text-left shadow-2xl shadow-zinc-950/50 backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
    @click="emit('select', project)"
  >
    <div class="flex gap-1 px-1 py-[2px]">
      <div
        class="size-2 rounded-full bg-red-500/90 transition-all duration-300 group-hover:bg-red-500/90 sm:bg-white/10"
      />
      <div
        class="size-2 rounded-full bg-yellow-500/90 transition-all duration-300 group-hover:bg-yellow-500/90 sm:bg-white/10"
      />
      <div
        class="size-2 rounded-full bg-green-500/90 transition-all duration-300 group-hover:bg-green-500/90 sm:bg-white/10"
      />
    </div>
    <div class="flex h-56 justify-center overflow-hidden rounded-lg">
      <NuxtImg
        :placeholder="img(`${project.image}`)"
        width="1536"
        :alt="project.name + ' project image'"
        class="h-full rounded-lg object-cover transition-all duration-300 group-hover:scale-105"
        :src="project.image"
      />
    </div>
    <div class="absolute bottom-0 flex w-full justify-center">
      <div
        class="rounded-t-lg border-x border-t border-white/10 border-b-transparent px-4 py-[5px] shadow-md backdrop-blur-md sm:w-2/3"
      >
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <component
              :is="project.stacks?.[0]?.logo"
              v-if="project.stacks?.[0]?.logo"
              :alt="project.name + ' logo'"
              :aria-label="project.name + ' logo'"
              :font-controlled="false"
              class="size-5 text-white/90"
            />
            <div class="flex items-center gap-2">
              <span
                class="whitespace-nowrap text-sm font-semibold text-white/90"
              >
                {{ project.name }}
              </span>
              <span class="whitespace-nowrap text-xs text-neutral-500">
                {{
                  project.release === "soon"
                    ? $t("global.soon") + "..."
                    : project.release
                }}
              </span>
            </div>
          </div>
          <div
            class="flex items-center justify-center rounded-full border border-transparent p-1 shadow-md backdrop-blur-md transition-all duration-500 group-hover:border-white/10"
          >
            <UIcon
              name="i-heroicons-plus"
              class="size-3 text-white transition-transform duration-500 group-hover:rotate-90"
            />
          </div>
        </div>
      </div>
    </div>
  </button>
</template>
