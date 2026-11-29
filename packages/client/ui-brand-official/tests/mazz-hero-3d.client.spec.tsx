// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, waitFor } from '@testing-library/react'
import { createPortal } from 'react-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { MAZZ_EMBLEM_MODEL_URL, MazzHero3D } from '../src/client/MazzHero3D.tsx'
import { attachHero3D, type Hero3DOptions } from '../src/client/hero3d-renderer.ts'

vi.mock('../src/client/hero3d-renderer.ts', () => ({ attachHero3D: vi.fn() }))

const attach = vi.mocked(attachHero3D)

function createHandle() {
  const handle = { pulse: vi.fn(), dispose: vi.fn() }
  attach.mockReturnValueOnce(handle)
  return handle
}

afterEach(() => {
  vi.restoreAllMocks()
  cleanup()
  document.body.replaceChildren()
  attach.mockReset()
})

describe('MazzHero3D frame layer', () => {
  it('lazily attaches the 3D renderer when hero is true and disposes on unmount', async () => {
    const handle = createHandle()
    const view = render(<MazzHero3D hero><p>content</p></MazzHero3D>)
    const canvas = view.container.querySelector('canvas')
    expect(canvas?.getAttribute('aria-hidden')).toBe('true')
    await waitFor(() => {
      expect(attach).toHaveBeenCalledOnce()
    })
    expect(attach).toHaveBeenCalledWith(
      canvas,
      expect.objectContaining({ modelUrl: MAZZ_EMBLEM_MODEL_URL }),
    )
    view.rerender(<MazzHero3D hero><p>updated</p></MazzHero3D>)
    expect(attach).toHaveBeenCalledOnce()
    view.unmount()
    expect(handle.dispose).toHaveBeenCalledOnce()
  })

  it('releases the 3D stage cleanly when leaving the blank hero', async () => {
    const handle = createHandle()
    const view = render(<MazzHero3D hero><p>content</p></MazzHero3D>)
    await waitFor(() => {
      expect(attach).toHaveBeenCalledOnce()
    })
    view.rerender(<MazzHero3D hero={false}><p>content</p></MazzHero3D>)
    expect(view.container.querySelector('canvas')).toBeNull()
    expect(view.getByText('content')).toBeTruthy()
    expect(handle.dispose).toHaveBeenCalledOnce()
    fireEvent.click(view.getByText('content'))
    expect(handle.pulse).not.toHaveBeenCalled()
  })

  it('pulses only for primary clicks on blank space inside its own frame', async () => {
    const handle = createHandle()
    const overlay = document.createElement('div')
    document.body.append(overlay)
    const view = render(
      <MazzHero3D hero>
        <section data-testid="blank">
          <button type="button">control</button>
          <div data-composer-card=""><span>card</span></div>
          {createPortal(<span>overlay</span>, overlay)}
        </section>
      </MazzHero3D>,
    )
    await waitFor(() => {
      expect(attach).toHaveBeenCalledOnce()
    })
    fireEvent.click(view.getByText('control'))
    fireEvent.click(view.getByText('card'))
    fireEvent.click(view.getByText('overlay'))
    fireEvent.click(view.getByTestId('blank'), { button: 2 })
    expect(handle.pulse).not.toHaveBeenCalled()
    fireEvent.click(view.getByTestId('blank'))
    expect(handle.pulse).toHaveBeenCalledOnce()
  })

  it('falls back to a subtle hexagonal SVG silhouette if WebGL or GLB loading fails', async () => {
    let capturedOptions: Hero3DOptions | undefined
    attach.mockImplementationOnce((_canvas, options) => {
      capturedOptions = options
      return { pulse: vi.fn(), dispose: vi.fn() }
    })
    const view = render(<MazzHero3D hero><p>content</p></MazzHero3D>)
    await waitFor(() => {
      expect(capturedOptions).toBeDefined()
    })
    act(() => {
      capturedOptions?.onFallback()
    })
    expect(view.container.querySelector('canvas')).toBeNull()
    expect(view.container.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 64 64')
  })
})
