// One tile in the /about stack grid.
//
// A tile shows either a brand logo or a generic icon, never both. `logo` names
// a nuxt-svgo component built from app/assets/logo/ (SvgoLaravel, SvgoDocker,
// ...). `icon` is an iconify name for the lucide set that is already bundled,
// and exists for the parts of the stack that are a capability rather than a
// product - domains, DNS, TLS, a plain Linux box - where inventing a brand
// mark would be both wrong and misleading.
export type Stack = {
  name: string
  link?: string
  logo?: string
  icon?: string
}

export type StackData = {
  items: Stack[]
}
