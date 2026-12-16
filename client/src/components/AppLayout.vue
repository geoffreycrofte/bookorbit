<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar'
import AppSidebar from '@/components/AppSidebar.vue'
import MobileShellBar from '@/components/MobileShellBar.vue'
import DatabaseCollationWarning from '@/components/DatabaseCollationWarning.vue'
import CommandPalette from '@/features/command-palette/components/CommandPalette.vue'
import BookMetadataFetchWidget from '@/features/book-metadata-fetch/components/BookMetadataFetchWidget.vue'
import { useAppStyleScope } from '@/composables/useAppStyleScope'
import { useShellGlowAnchor } from '@/composables/useShellGlowAnchor'
import { useShellServices } from '@/composables/useShellServices'
import { useThemeStore } from '@/stores/theme'

const route = useRoute()
const { t } = useI18n()
const themeStore = useThemeStore()
useAppStyleScope()
useShellServices()

const shellGlow = ref<HTMLElement | null>(null)
useShellGlowAnchor(shellGlow)

const BOOK_ROUTE_NAMES = new Set(['book-detail'])

/**
 * The request drawer is a child route of the list, so the list has to stay mounted while the URL
 * moves under it. Keying on the path would remount it, re-fetch the rows and run the page
 * transition every time a drawer opened.
 */
const REQUEST_ROUTE_NAMES = new Set(['book-requests', 'book-request-detail', 'book-request-releases'])

// Grid views are kept alive so scroll position and virtual list state survive
// round-trips to the book detail / metadata editor page.
const GRID_VIEW_NAMES = [
  'HomeView',
  'SmartScopeView',
  'CollectionView',
  'AuthorsView',
  'SeriesView',
  'SeriesDetailView',
  'MagazinesView',
  'MagazineDetailView',
  'TaxonomyIndexView',
  'TaxonomyView',
  'AuthorDetailView',
  'LibrariesView',
  'SmartScopesView',
  'CollectionsView',
  'StatisticsBooksView',
]

const viewKey = computed(() => {
  const name = String(route.name)
  if (BOOK_ROUTE_NAMES.has(name)) return name
  if (REQUEST_ROUTE_NAMES.has(name)) return 'requests'
  if (name.startsWith('settings-')) return 'settings'
  if (name.startsWith('tools-')) return 'tools'
  // The books behind a Library Stats number differ only by the query, so each address is its own page.
  if (name === 'statistics-books') return route.fullPath
  return route.path
})

/**
 * Keyboard and screen reader users would otherwise tab through the whole sidebar on every page.
 * Focus moves to the scrolling view area itself, so the arrow keys and Page Down scroll the page
 * from there. The router is left out: the link changes no route.
 */
function skipToContent(event: MouseEvent) {
  event.preventDefault()
  document.getElementById('app-content')?.focus()
}
</script>

<template>
  <SidebarProvider class="app-shell min-h-svh" :class="themeStore.appliedBackgroundClass">
    <a
      href="#app-content"
      class="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-lg focus:outline-2 focus:outline-ring"
      data-testid="skip-to-content"
      @click="skipToContent"
    >
      {{ t('components.appShell.skipToContent') }}
    </a>
    <AppSidebar />
    <SidebarInset class="app-shell-inset flex flex-col h-svh overflow-hidden relative bg-transparent pb-(--shell-gap)">
      <div ref="shellGlow" aria-hidden="true" class="shell-glow" />
      <!-- No global header: the sidebar holds the shell controls. Phones get a slim bar only on
           pages that do not open with their own title row. -->
      <MobileShellBar />
      <DatabaseCollationWarning />

      <!-- Independent View Area: every page scrolls here, without a document-level scrollbar. -->
      <div
        id="app-content"
        tabindex="-1"
        class="app-shell-scroll focus:outline-none ps-(--shell-content-gutter) pe-(--shell-gap) pt-(--shell-gap) flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth bg-transparent"
      >
        <router-view v-slot="{ Component }">
          <Transition name="page" mode="out-in">
            <KeepAlive :include="GRID_VIEW_NAMES" :max="10">
              <component :is="Component" :key="viewKey" />
            </KeepAlive>
          </Transition>
        </router-view>
      </div>
    </SidebarInset>
    <BookMetadataFetchWidget :hide-book-card="route.name === 'settings-metadata-auto-fetch'" />
    <CommandPalette />
  </SidebarProvider>
</template>

<style scoped>
/* No more masks or negative margins. Clean, stable layout. */
</style>
