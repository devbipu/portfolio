<script setup lang="ts">
import type { Project } from '~/types/Project'

const { locale } = useI18n()

const { data: projects } = await useAsyncData(
  'projects',
  () =>
    queryContent<Project>('/projects')
      .locale(locale.value)
      .sort({ release: -1 })
      .find(),
  {
    watch: [locale],
  },
)

const featured = computed(
  () => projects.value?.filter(project => project.featured) ?? [],
)

// Same shared modal the /works grid uses, so a project reads identically
// wherever it is opened from.
const selected = ref<Project | null>(null)
const open = ref(false)

function select(project: Project) {
  selected.value = project
  open.value = true
}
</script>

<template>
  <div class="flex w-full flex-col gap-6">
    <h3 class="font-newsreader italic text-white-shadow text-xl">
      {{ $t('navigation.works') }}
    </h3>
    <div class="flex w-full flex-col gap-4">
      <button
        v-for="project in featured"
        :key="project.name"
        type="button"
        class="flex w-full cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-left hover:bg-secondary hover:text-main focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        :aria-label="`${project.name} - ${$t('works.open_details')}`"
        @click="select(project)"
      >
        <span class="whitespace-nowrap">
          {{ project.name }}
        </span>
        <div class="mx-2 h-[0.1px] w-full bg-muted" />
        <span class="whitespace-nowrap text-muted">
          {{
            project.release === 'soon'
              ? $t('global.soon') + '...'
              : project.release
          }}
        </span>
      </button>
    </div>
    <NuxtLink to="/works">
      <span
        class="font-newsreader italic text-white-shadow cursor-pointer text-sm"
      >
        {{ $t('global.see_more') }}
      </span>
    </NuxtLink>

    <ProjectModal
      v-model:open="open"
      :project="selected"
    />
  </div>
</template>

<style scoped></style>
