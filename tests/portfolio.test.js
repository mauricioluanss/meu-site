import { describe, it, expect } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createVuetify } from 'vuetify'
import { VContainer, VTabs, VTab, VDivider, VTabsWindow, VTabsWindowItem, VSheet } from 'vuetify/components'
import * as directives from 'vuetify/directives'
import Informacoes from '../src/Informacoes.vue'

function mountInfo() {
  return mount(Informacoes, {
    global: { plugins: [createVuetify({ components: { VContainer, VTabs, VTab, VDivider, VTabsWindow, VTabsWindowItem, VSheet }, directives })] },
  })
}

describe('Portfolio', () => {
  it('abre a apresentacao por padrao', async () => {
    const wrapper = mountInfo()
    await flushPromises()
    expect(wrapper.text()).toContain('Sou desenvolvedor de software')
    expect(wrapper.findAll('[role="tab"]')[0].attributes('aria-selected')).toBe('true')
    wrapper.unmount()
  })

  it('permite abrir projetos e acessar os quatro repositorios', async () => {
    const wrapper = mountInfo()
    await wrapper.findAll('[role="tab"]')[1].trigger('click')
    await flushPromises()
    const links = wrapper.findAll('article a')
    expect(links).toHaveLength(4)
    for (const slug of ['meu-site', 'integracao-clisitef-c', 'gerador-fichas-3.0', 'extratos-sellers-public']) {
      expect(links.some(a => a.attributes('href') === `https://github.com/mauricioluanss/${slug}`)).toBe(true)
    }
    expect(links.every(a => a.attributes('rel').includes('noopener'))).toBe(true)
    wrapper.unmount()
  })

  it('permite abrir contato com email e perfil GitHub', async () => {
    const wrapper = mountInfo()
    await wrapper.findAll('[role="tab"]')[2].trigger('click')
    await flushPromises()
    expect(wrapper.find('a[href="mailto:mauricioluan2023@gmail.com"]').exists()).toBe(true)
    expect(wrapper.find('a[href="https://github.com/mauricioluanss"]').exists()).toBe(true)
    wrapper.unmount()
  })
})
