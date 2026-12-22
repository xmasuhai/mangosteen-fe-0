import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { NotifyOptions } from 'vant'
import { useGlobalHintsBus, type GlobalHintPayload } from '../useGlobalHintsBus.ts'

describe('useGlobalHintsBus', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    useGlobalHintsBus().reset()
  })

  it('creates bus with default event name', () => {
    const bus = useGlobalHintsBus()
    expect(bus).toBeDefined()
    expect(typeof bus.emit).toBe('function')
    expect(typeof bus.on).toBe('function')
    expect(typeof bus.off).toBe('function')
    expect(typeof bus.reset).toBe('function')
  })

  it('creates bus with custom event name', () => {
    const bus = useGlobalHintsBus('custom-event')
    expect(bus).toBeDefined()
  })

  it('emits and receives string payload', () => {
    const bus = useGlobalHintsBus()
    const callback = vi.fn<(payload: GlobalHintPayload, event?: string) => void>()
    bus.on(callback)

    const message = 'test message'
    bus.emit(message)

    expect(callback).toHaveBeenCalledWith(message, undefined)
  })

  it('emits and receives NotifyOptions payload', () => {
    const bus = useGlobalHintsBus()
    const callback = vi.fn<(payload: GlobalHintPayload, event?: string) => void>()
    bus.on(callback)

    const options: NotifyOptions = {
      type: 'warning',
      message: 'notify message',
      position: 'top',
    }
    bus.emit(options)

    expect(callback).toHaveBeenCalledWith(options, undefined)
  })

  it('supports multiple listeners', () => {
    const bus = useGlobalHintsBus()
    const callback1 = vi.fn<(payload: GlobalHintPayload, event?: string) => void>()
    const callback2 = vi.fn<(payload: GlobalHintPayload, event?: string) => void>()

    bus.on(callback1)
    bus.on(callback2)

    bus.emit('multi-listener test')

    expect(callback1).toHaveBeenCalledWith('multi-listener test', undefined)
    expect(callback2).toHaveBeenCalledWith('multi-listener test', undefined)
  })

  it('removes listener with off', () => {
    const bus = useGlobalHintsBus()
    const callback = vi.fn<(payload: GlobalHintPayload) => void>()
    bus.on(callback)

    bus.off(callback)
    bus.emit('should not receive')

    expect(callback).not.toHaveBeenCalled()
  })

  it('resets bus and clears all listeners', () => {
    const bus = useGlobalHintsBus()
    const callback = vi.fn<(payload: GlobalHintPayload) => void>()
    bus.on(callback)

    bus.reset()
    bus.emit('after reset')

    expect(callback).not.toHaveBeenCalled()
  })

  it('different event names create independent buses', () => {
    const bus1 = useGlobalHintsBus('event-1')
    const bus2 = useGlobalHintsBus('event-2')

    const callback1 = vi.fn<(payload: GlobalHintPayload, event?: string) => void>()
    const callback2 = vi.fn<(payload: GlobalHintPayload, event?: string) => void>()

    bus1.on(callback1)
    bus2.on(callback2)

    bus1.emit('event 1 message')
    bus2.emit('event 2 message')

    expect(callback1).toHaveBeenCalledWith('event 1 message', undefined)
    expect(callback1).not.toHaveBeenCalledWith('event 2 message', undefined)
    expect(callback2).toHaveBeenCalledWith('event 2 message', undefined)
    expect(callback2).not.toHaveBeenCalledWith('event 1 message', undefined)
  })
})