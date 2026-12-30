window.__ModuleLoader__.load({
  id: 'dsh-assistant-text-tone',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'assistantTextTone'
    const NAMESPACE = 'assistant-text-tone'
    const PACKAGE = 'dsh-assistant-text-tone'
    const ROW_KEY = 'dsh-assistant-text-tone#assistant-text-tone'
    const DEFAULT_COLOR = 'rgb(190, 195, 202)'
    const COLOR_PATTERN = /^(?:#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})|[a-zA-Z][a-zA-Z\d-]*\([\w\d.,%\s/+-]*\)|[a-zA-Z]+)$/

    const en = {
      summary: 'Sets the CSS color of assistant reply text in the dark theme.',
      label: 'Assistant reply color',
      hint: 'Any CSS color, for example rgb(190, 195, 202) or #bec3ca.',
      invalid: 'Enter a CSS color: a hex value, a color function like rgb(...), or a color name.',
      save: 'Save',
      saving: 'Saving…',
      saved: 'Saved',
      refused: 'The Host refused this value.',
      failed: 'Could not save the color.',
      loading: 'Loading…',
      unavailable: 'This configuration is not available right now.',
    }

    const zh = {
      summary: '設定深色主題下助理回覆文字的 CSS 顏色。',
      label: '助理回覆顏色',
      hint: '任何 CSS 顏色，例如 rgb(190, 195, 202) 或 #bec3ca。',
      invalid: '請輸入 CSS 顏色：十六進位色碼、像 rgb(...) 的顏色函式，或顏色名稱。',
      save: '儲存',
      saving: '儲存中…',
      saved: '已儲存',
      refused: '主機拒絕了這個值。',
      failed: '無法儲存顏色。',
      loading: '載入中…',
      unavailable: '目前無法使用這項設定。',
    }

    const inputStyle = {
      padding: '6px 8px',
      borderRadius: '6px',
      border: '1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.5))',
      background: 'transparent',
      color: 'inherit',
      font: 'inherit',
    }
    const buttonStyle = {
      padding: '6px 12px',
      borderRadius: '6px',
      border: '1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.5))',
      background: 'transparent',
      color: 'inherit',
      font: 'inherit',
    }

    function ColorSettings(props) {
      const { t, view, toneForm } = props
      const snapshot = React.useSyncExternalStore(
        React.useCallback((listener) => toneForm.subscribe(listener), [toneForm]),
        () => toneForm.getSnapshot(),
      )
      const value = snapshot.value
      const accepted = value && typeof value.color === 'string' ? value.color : DEFAULT_COLOR
      const revision = snapshot.revision
      const [draft, setDraft] = React.useState(accepted)
      const [status, setStatus] = React.useState('')
      React.useEffect(() => { setDraft(accepted) }, [accepted, revision])

      if (view === 'summary') return h('span', null, t('summary'))
      if (snapshot.status === 'unavailable') return h('p', { style: { margin: 0 } }, t('unavailable'))
      if (snapshot.status !== 'ready') return h('p', { style: { margin: 0 } }, t('loading'))

      const text = draft.trim()
      const valid = COLOR_PATTERN.test(text)
      const changed = text !== accepted
      const saving = status === 'saving'
      const disabled = !snapshot.writable || !changed || !valid || saving
      const save = async () => {
        if (disabled) return
        setStatus('saving')
        try {
          const acceptedByHost = await toneForm.mutate([{ op: 'set', path: ['color'], value: text }], revision)
          setStatus(acceptedByHost ? 'saved' : 'refused')
        } catch (_error) {
          setStatus('failed')
        }
      }
      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '420px' } },
        h('label', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
          h('span', null, t('label')),
          h('input', {
            type: 'text',
            value: draft,
            spellCheck: false,
            autoComplete: 'off',
            'aria-invalid': valid ? undefined : true,
            style: inputStyle,
            onChange: (event) => { setDraft(event.target.value); setStatus('') },
          }),
        ),
        h('p', { style: { margin: 0, fontSize: '12px', opacity: 0.75 } }, valid ? t('hint') : t('invalid')),
        h('div', { style: { display: 'flex', gap: '8px', alignItems: 'center' } },
          h('button', {
            type: 'button',
            disabled,
            onClick: save,
            style: { ...buttonStyle, opacity: disabled ? 0.5 : 1, cursor: disabled ? 'default' : 'pointer' },
          }, saving ? t('saving') : t('save')),
          h('span', { role: 'status', style: { fontSize: '12px', opacity: 0.8 } }, status === '' || status === 'saving' ? '' : t(status)),
        ),
      )
    }

    return {
      inject: ['slots', 'locale', 'configForms'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, zh }))
        const toneForm = ctx.configForms.get(NAMESPACE)
        const injectFace = () => ({ toneForm })
        ctx.effect(() => ctx.configForms.whileServed([NAMESPACE], () => {
          const offBundle = ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
            name: 'plugins.bundle.config',
            key: PACKAGE,
            locale: NS,
            inject: injectFace,
          }, ColorSettings))
          const offRow = ctx.slots.inject('plugins.row.config', () => ctx.slots.register({
            name: 'plugins.row.config',
            key: ROW_KEY,
            locale: NS,
            inject: injectFace,
          }, ColorSettings))
          return () => { offBundle(); offRow() }
        }))
      },
    }
  },
})
