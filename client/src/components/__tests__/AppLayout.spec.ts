import { mount, type VueWrapper } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { i18n } from '@/i18n'
import AppLayout from '../AppLayout.vue'

vi.mock('vue-router', async (importOriginal) => ({
  ...(await importOriginal<typeof import('vue-router')>()),
  useRoute: () => ({ name: 'home', path: '/', fullPath: '/' }),
}))
vi.mock('@/stores/theme', () => ({ useThemeStore: () => ({ appliedBackgroundClass: '' }) }))
vi.mock('@/composables/useAppStyleScope', () => ({ useAppStyleScope: vi.fn() }))
vi.mock('@/composables/useShellServices', () => ({ useShellServices: vi.fn() }))
vi.mock('@/composables/useShellGlowAnchor', () => ({ useShellGlowAnchor: vi.fn() }))

function mountLayout() {
  return mount(AppLayout, {
    attachTo: document.body,
    global: {
      stubs: {
        SidebarProvider: { template: '<div><slot /></div>' },
        SidebarInset: { template: '<main><slot /></main>' },
        AppSidebar: { template: '<nav><a href="/">Dashboard</a></nav>' },
        MobileShellBar: true,
        DatabaseCollationWarning: true,
        BookMetadataFetchWidget: true,
        CommandPalette: true,
        RouterView: true,
        'router-view': true,
      },
    },
  })
}

describe('AppLayout skip link', () => {
  let wrapper: VueWrapper
  beforeEach(() => {
    i18n.global.locale.value = 'en'
  })
  afterEach(() => wrapper.unmount())

  it('comes before the sidebar, so it is the first thing the keyboard reaches', () => {
    wrapper = mountLayout()
    const focusable = wrapper.element.querySelectorAll('a[href], button')
    expect(focusable[0]?.getAttribute('data-testid')).toBe('skip-to-content')
    expect(focusable[0]?.textContent?.trim()).toBe('Skip to content')
  })

  it('moves focus to the page content, past the sidebar', async () => {
    wrapper = mountLayout()
    await wrapper.get('[data-testid="skip-to-content"]').trigger('click')

    const content = document.getElementById('app-content')
    expect(content).not.toBeNull()
    expect(document.activeElement).toBe(content)
  })
})
