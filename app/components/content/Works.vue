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

// One modal for the whole grid, with the clicked project swapped into it.
// Mounting a modal per card would duplicate the carousel and the content
// query for every project on the page.
const selected = ref<Project | null>(null)
const open = ref(false)

function select(project: Project) {
  selected.value = project
  open.value = true
}
</script>

<template>
  <section class="mx-auto mt-4 flex max-w-4xl flex-col p-7 sm:mt-20">
    <h1 class="font-newsreader italic text-white-shadow text-center text-4xl">
      <ContentSlot :use="$slots.title" />
    </h1>
    <h2 class="text-center text-lg font-extralight italic text-muted">
      <ContentSlot :use="$slots.subtitle" />
    </h2>
    <Divider class="mb-8 mt-2" />
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <ProjectCard
        v-for="project in projects"
        :key="project.name"
        :project="project"
        @select="select"
      />
    </div>

    <ProjectModal
      v-model:open="open"
      :project="selected"
    />
  </section>
</template>
