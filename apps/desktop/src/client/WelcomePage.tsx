/** MAZZ CODE desktop welcome view: API key setup or direct entry via local MAZZ Control gateway. */
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Toast } from '@deepseek-ai/dsh-client-ui-primitives/src/Toast.tsx'
import type { WelcomeApi } from '../welcome-api.ts'

type Page = 'entry' | 'key'

/**
 * Render the standalone MAZZ CODE welcome flow using shell-owned operations
 * and localized copy. Offers either API key configuration or direct workspace
 * entry using the local MAZZ Control gateway (`skip()`).
 * @param props.api - isolated preload API; no credentials leave the shell boundary.
 * @returns welcome view with clean entry and API-key steps.
 */
export function Welcome({ api }: { api: WelcomeApi }) {
  const { messages: m } = api
  const [expiryNotice, setExpiryNotice] = useState(false)
  const [page, setPage] = useState<Page>('entry')
  const visiblePage = useRef<Page>('entry')
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const [entryError, setEntryError] = useState('')
  const [busy, setBusy] = useState(false)
  const busyRef = useRef(false)
  const mounted = useRef(true)
  const input = useRef<HTMLInputElement>(null)
  const keyButton = useRef<HTMLButtonElement>(null)
  const focusEntry = useRef(false)

  function navigate(next: Page) {
    setPage(next)
  }

  useEffect(() => {
    mounted.current = true
    document.documentElement.lang = api.id
    document.title = m.welcomeTitle
    const takeNotice = (): void => {
      void api.takeNotice().then((notice) => {
        if (mounted.current && notice === 'session-expired') setExpiryNotice(true)
      }).catch((_closedChannel: unknown) => {
        // A closed Welcome IPC channel must not interrupt the welcome view.
      })
    }
    takeNotice()
    const stop = api.onAccountState(() => {
      takeNotice()
    })
    return () => { mounted.current = false; stop() }
  }, [api, m.welcomeTitle])

  useEffect(() => {
    if (page === 'entry' && visiblePage.current !== 'entry') void api.analytics?.('auth_page_view', {})
    visiblePage.current = page
    if (page === 'key') input.current?.focus()
    else if (page === 'entry' && focusEntry.current) {
      focusEntry.current = false
      keyButton.current?.focus()
    }
  }, [page, api])

  async function saveKey(event: FormEvent) {
    event.preventDefault()
    if (busyRef.current) return
    void api.analytics?.('api_key_save_click', {})
    const value = draft.trim()
    if (!/^[\x21-\x7e]+$/.test(value) || /^[A-Z][A-Z0-9_]*=[^=]/.test(value)
      || ((value.startsWith('"') || value.startsWith("'") || value.charCodeAt(0) === 96) && value.at(-1) === value[0])) {
      setError(value === '' ? m.welcomeKeyBlank : m.welcomeKeyInvalid)
      input.current?.focus()
      return
    }
    busyRef.current = true
    setBusy(true)
    setError('')
    try {
      const result = await api.saveApiKey(value)
      if (!mounted.current) return
      if (result.ok) setDraft('')
      else setError(m.welcomeKeyFailed)
    } catch {
      if (mounted.current) setError(m.welcomeKeyFailed)
    } finally {
      busyRef.current = false
      if (mounted.current) setBusy(false)
    }
  }

  async function skip(origin: Page) {
    if (busyRef.current) return
    busyRef.current = true
    setBusy(true)
    setError('')
    setEntryError('')
    try {
      await api.skip()
      if (mounted.current) setDraft('')
    } catch {
      if (mounted.current) {
        if (origin === 'entry') setEntryError(m.welcomeContinueFailed)
        else setError(m.welcomeContinueFailed)
      }
    } finally {
      busyRef.current = false
      if (mounted.current) setBusy(false)
    }
  }

  const heading = page === 'entry' ? 'welcome-heading' : 'key-title'

  return <>
    {expiryNotice && <Toast text={m.welcomeSessionExpired} onDone={() => { setExpiryNotice(false) }} />}
    <div className="titlebar" aria-hidden="true" />
    <main className="welcome" aria-labelledby={heading}>
      <div className="brand-lockup" role="img" aria-label={m.welcomeBrand}>
        <svg className="brand-mark" viewBox="0 0 64 64" fill="none" width="36" height="36" aria-hidden="true">
          <path d="M32 4.5 55.8 18.2v27.6L32 59.5 8.2 45.8V18.2L32 4.5Z" stroke="#94B89A" strokeWidth="1.6" />
          <path d="M32 12.5 49 22.3v19.4L32 51.5 15 41.7V22.3L32 12.5Z" stroke="#C9A57A" strokeOpacity="0.82" strokeWidth="1.1" />
          <path d="M22 41.5 32 22l10 19.5M26.5 33h11" stroke="#94B89A" strokeWidth="2.2" strokeLinecap="square" strokeLinejoin="miter" />
          <circle cx="32" cy="32" r="2.2" fill="#C9A57A" />
          <path d="M32 4.5v7.8M55.8 32h-6.4M32 59.5v-7.8M8.2 32h6.4" stroke="#C9A57A" strokeWidth="1.1" />
        </svg>
        <span className="brand-wordmark">{m.welcomeBrand}</span>
      </div>

      <div id="tagline" className="tagline" hidden={page !== 'entry'}>
        <h1 id="welcome-heading">
          <span>{m.welcomeTaglineBefore}</span>
          <em>{m.welcomeTaglineBrand}</em>
          <span>{m.welcomeTaglineAfter}</span>
        </h1>
        <p id="welcome-description">{m.welcomeDescription}</p>
        <p id="entry-error" className="entry-error" role="alert" hidden={entryError === ''}>{entryError}</p>
      </div>

      <form
        id="key-form"
        className="key-form"
        hidden={page !== 'key'}
        noValidate
        onSubmit={(event) => { void saveKey(event) }}
        aria-busy={busy}
      >
        <header className="key-heading">
          <h1 id="key-title">{m.welcomeKeyTitle}</h1>
          <p id="key-description">{m.welcomeKeyDescription}</p>
        </header>
        <div className="key-field">
          <label className="visually-hidden" htmlFor="key-input">{m.welcomeKeyPlaceholder}</label>
          <input
            ref={input}
            id="key-input"
            type="password"
            autoComplete="new-password"
            autoCapitalize="off"
            spellCheck={false}
            required
            aria-describedby="key-description key-error"
            aria-invalid={error !== ''}
            placeholder={m.welcomeKeyPlaceholder}
            value={draft}
            disabled={busy}
            onChange={(event) => { setDraft(event.target.value); setError('') }}
          />
          <p id="key-error" className="key-error" role="alert" hidden={error === ''}>{error}</p>
        </div>
      </form>

      <div id="entry-actions" className="actions" hidden={page !== 'entry'}>
        <button
          ref={keyButton}
          id="api-key"
          className="primary"
          type="button"
          disabled={busy}
          onClick={() => {
            setEntryError('')
            void api.analytics?.('auth_page_click', { button_name: 'api-key' })
            navigate('key')
          }}
        >
          {m.welcomeApiKey}
        </button>
        <button
          id="local-gateway"
          className="secondary"
          type="button"
          disabled={busy}
          onClick={() => { void skip('entry') }}
        >
          {m.welcomeLocalGateway}
        </button>
      </div>

      <div id="key-actions" className="actions" hidden={page !== 'key'}>
        <button
          id="save-key"
          className="primary"
          type="submit"
          form="key-form"
          disabled={busy || draft.trim() === ''}
        >
          {m.welcomeKeySave}
        </button>
        <button
          id="skip-key"
          className="secondary"
          type="button"
          disabled={busy}
          onClick={() => { void skip('key') }}
        >
          {m.welcomeKeyLater}
        </button>
        <button
          id="back-to-login"
          className="back"
          type="button"
          disabled={busy}
          onClick={() => {
            if (busyRef.current) return
            setDraft('')
            setError('')
            focusEntry.current = true
            navigate('entry')
          }}
        >
          {m.welcomeKeyBack}
        </button>
      </div>
    </main>
  </>
}
