import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

const toCanvas = vi.hoisted(() => vi.fn())
vi.mock('qrcode', () => ({ default: { toCanvas } }))

import QrCode from './QrCode.vue'

describe('QrCode', () => {
  beforeEach(() => toCanvas.mockReset())

  it('draws the code', async () => {
    toCanvas.mockResolvedValue(undefined)
    const w = mount(QrCode, { props: { value: 'https://plate-pal.de/go/eat/abcdefghijkl', label: 'QR' } })
    await flushPromises()
    expect(toCanvas).toHaveBeenCalledOnce()
    expect(w.find('canvas').exists()).toBe(true)
    expect(w.find('a').exists()).toBe(false)
  })

  it('shows a text link instead when the value does not fit a code', async () => {
    toCanvas.mockRejectedValueOnce(new Error('The amount of data is too big to be stored in a QR Code'))
    const value = 'https://plate-pal.de/go/eat/abcdefghijkl'
    const w = mount(QrCode, { props: { value, label: 'QR' } })
    await flushPromises()
    expect(w.find('canvas').exists()).toBe(false)
    const link = w.find('a')
    expect(link.attributes('href')).toBe(value)
    expect(link.text()).toContain('plate-pal.de/go/eat/abcdefghijkl')
  })

  it('draws again after a failure when the value changes', async () => {
    toCanvas.mockImplementationOnce(() => { throw new Error('too big') }).mockResolvedValue(undefined)
    const w = mount(QrCode, { props: { value: 'https://plate-pal.de/a', label: 'QR' } })
    await flushPromises()
    expect(w.find('a').exists()).toBe(true)
    await w.setProps({ value: 'https://plate-pal.de/b' })
    await flushPromises()
    expect(w.find('canvas').exists()).toBe(true)
    expect(w.find('a').exists()).toBe(false)
  })
})
