<script setup lang="ts">
import type { PropType } from 'vue'
import type { Project } from '~/types/Project'

const props = defineProps({
  project: {
    type: Object as PropType<Project | null>,
    default: null,
  },
})

// v-model:open, so the owning page keeps a single modal and swaps the project
// into it rather than mounting one modal per card.
const open = defineModel<boolean>('open', { default: false })

const { locale } = useI18n()

// `image` is always the first slide; `images` holds only the extras. Filtering
// keeps a trailing empty `images:` key in frontmatter from rendering a blank
// slide, which is how every project file in content/ is currently written.
const slides = computed(() => {
  const extra = (props.project?.images ?? []).filter(Boolean)
  return [props.project?.image, ...extra].filter(Boolean) as string[]
})

// A project is only linkable when it has a real URL and is actually out. '#'
// is the placeholder used in content for work with no public site, and 'soon'
// marks work that is not released - neither should render a dead link.
const siteLink = computed(() => {
  const link = props.project?.link
  if (!link || link === '#') return null
  if (props.project?.release === 'soon') return null
  return link
})

// Stacks carry a `logo` only when a matching nuxt-svgo component exists, so
// the ones without fall back to a plain text chip instead of rendering
// nothing. Guards against a logo name that was typo'd in frontmatter too.
const stacks = computed(() => props.project?.stacks ?? [])
</script>

<template>
  <UModal
    v-model="open"
    :ui="{
      width: 'sm:max-w-3xl w-full',
      container: 'items-center',
    }"
  >
    <UCard
      v-if="project"
      :ui="{
        ring: '',
        base: 'overflow-hidden',
        divide: 'divide-y divide-white/10',
        background: 'bg-zinc-950',
        header: { padding: 'px-4 py-4 sm:px-6' },
        body: { padding: 'px-4 py-4 sm:p-6' },
        footer: { padding: 'px-4 py-3 sm:px-6' },
      }"
    >
      <template #header>
        <div class="flex items-start justify-between gap-4">
          <div class="flex flex-col gap-1">
            <h2
              id="project-modal-title"
              class="font-newsreader text-xl italic text-white-shadow sm:text-2xl"
            >
              {{ project.name }}
            </h2>
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span class="text-xs text-muted">
                {{
                  project.release === 'soon'
                    ? $t('global.soon') + '...'
                    : project.release
                }}
              </span>
              <span
                v-if="project.role"
                class="text-xs font-extralight text-white/70"
              >
                {{ project.role }}
              </span>
            </div>
          </div>

          <UButton
            color="gray"
            variant="ghost"
            icon="i-heroicons-x-mark-20-solid"
            class="-my-1 shrink-0"
            :aria-label="$t('global.close')"
            @click="open = false"
          />
        </div>
      </template>

      <div class="flex flex-col gap-5">
        <!-- screenshots. A single-image project gets a plain <img> rather than
             a carousel with one slide and dead arrows. -->
        <UCarousel
          v-if="slides.length > 1"
          v-slot="{ item }"
          arrows
          indicators
          :items="slides"
          :ui="{ item: 'basis-full' }"
          class="overflow-hidden rounded-lg border border-white/10"
        >
          <NuxtImg
            :src="item"
            width="1536"
            :alt="`${project.name} screenshot`"
            class="w-full object-cover"
            draggable="false"
          />
        </UCarousel>
        <div
          v-else-if="slides.length === 1"
          class="overflow-hidden rounded-lg border border-white/10"
        >
          <NuxtImg
            :src="slides[0]"
            width="1536"
            :alt="`${project.name} screenshot`"
            class="w-full object-cover"
            draggable="false"
          />
        </div>

        <p
          v-if="project.description"
          class="text-pretty font-extralight leading-relaxed tracking-wide text-white/75"
        >
          {{ project.description }}
        </p>

        <div v-if="project.highlights?.length">
          <p class="mb-2 text-xs uppercase tracking-wider text-muted">
            {{ $t('works.highlights') }}
          </p>
          <ul class="flex flex-col gap-1.5">
            <li
              v-for="item in project.highlights"
              :key="item"
              class="flex items-start gap-2 text-sm font-extralight text-white/70"
            >
              <UIcon
                name="i-heroicons-check"
                class="mt-0.5 size-4 shrink-0 text-white/40"
                aria-hidden="true"
              />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <div v-if="stacks.length">
          <p class="mb-2 text-xs uppercase tracking-wider text-muted">
            {{ $t('works.built_with') }}
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <template
              v-for="item in stacks"
              :key="item.name"
            >
              <AboutStackItem
                v-if="item.logo"
                size="size-6"
                btn-c-s-s="p-3"
                :item="item"
              />
              <span
                v-else
                class="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-muted"
              >
                {{ item.name }}
              </span>
            </template>
          </div>
        </div>

        <!-- the markdown body, for projects that have one. ContentQuery is
             skipped entirely when _path is missing so it cannot fire a query
             for an undefined path. -->
        <ContentQuery
          v-if="project._path"
          v-slot="{ data }"
          :path="project._path"
          :locale="locale"
          find="one"
        >
          <div
            v-if="data?.body?.children?.length"
            class="prose prose-invert max-w-none prose-p:font-extralight prose-p:text-white/75"
          >
            <ContentRenderer :value="data" />
          </div>
        </ContentQuery>
      </div>

      <template #footer>
        <div class="flex items-center justify-between gap-3">
          <span
            v-if="project.client"
            class="text-xs text-muted"
          >
            {{ project.client }}
          </span>
          <span v-else />

          <SpotlightButton v-if="siteLink">
            <NuxtLink
              class="white-gradient relative flex items-center justify-center gap-2 transition-all duration-200"
              :to="siteLink"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`${project.name} ${$t('works.visit_site')}`"
            >
              {{ $t('works.visit_site') }}
              <UIcon
                name="heroicons-arrow-top-right-on-square"
                class="size-5 text-white/80"
                aria-hidden="true"
              />
            </NuxtLink>
          </SpotlightButton>
          <span
            v-else
            class="text-xs text-muted"
          >
            {{ $t('works.no_public_link') }}
          </span>
        </div>
      </template>
    </UCard>
  </UModal>
</template>
