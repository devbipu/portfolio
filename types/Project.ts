import type { ParsedContent } from '@nuxt/content/dist/runtime/types'

// One entry in a project's `stacks:` frontmatter. `logo` is the name of a
// globally registered nuxt-svgo component (SvgoLaravel, SvgoVue, ...), which
// is why it is a string here and resolved with <component :is> at render time.
export type ProjectStack = {
  name: string
  link?: string
  logo?: string
}

// A project is a markdown file in content/en/projects/. Everything past
// `name` and `image` is optional, because the detail modal is built to render
// whatever a given project happens to carry rather than demand a full record.
export type Project = ParsedContent & {
  name: string
  // A year, or the literal 'soon' for work that is not public yet.
  release: string | number
  image: string
  // Omitted, or '#', when there is no public site to send anyone to.
  link?: string
  featured?: boolean
  // Shown in the detail modal. Falls back to nothing rather than placeholder
  // copy, so an unwritten project simply shows less.
  description?: string
  role?: string
  client?: string
  stacks?: ProjectStack[]
  // Extra screenshots for the modal carousel. `image` is always the first
  // slide, so this holds only the additional ones.
  images?: string[]
  highlights?: string[]
}
