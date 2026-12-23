import React, { useEffect, useRef, useState } from 'react'
import { Lock, LockOpen } from 'lucide-react'
import { play } from '../stage/engine'
import d from './Demo.module.css'

const text = (b: Uint8Array) => btoa(String.fromCharCode(...b))

/** Really encrypts what is typed, with a throwaway key made on this page, and shows what a server would get. */
export default function VaultDemo() {
  const [secret, setSecret] = useState('river-lamp-91')
  const [sealed, setSealed] = useState('')
  const [opened, setOpened] = useState<string | null>(null)
  const key = useRef<Promise<CryptoKey> | null>(null)
  const box = useRef<{ iv: Uint8Array<ArrayBuffer>; data: ArrayBuffer } | null>(null)
  const works = typeof crypto !== 'undefined' && !!crypto.subtle

  useEffect(() => {
    if (!works) return
    let current = true
    key.current ??= crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
    key.current.then(async (k) => {
      const iv = crypto.getRandomValues(new Uint8Array(12))
      const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(secret))
      if (!current) return
      box.current = { iv, data }
      setSealed(text(iv) + text(new Uint8Array(data)))
    })
    return () => { current = false }
  }, [secret, works])

  const change = (v: string) => {
    setSecret(v)
    setOpened(null)
    play('lock')
  }

  const toggle = async () => {
    if (opened !== null) {
      setOpened(null)
      play('lock')
      return
    }
    if (!box.current || !key.current) return
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: box.current.iv }, await key.current, box.current.data)
    setOpened(new TextDecoder().decode(plain))
    play('unlock')
  }

  return (
    <>
      <label className={d.field}>
        <span className={d.label}>Type a made-up password</span>
        <input
          type="text" value={secret} maxLength={40} onChange={(e) => change(e.target.value)}
          autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} data-1p-ignore data-lpignore="true"
        />
      </label>
      <div className={d.sealed}>
        <span className={d.label}>{opened === null ? 'What our server would keep' : 'Opened with your key'}</span>
        <code className={opened === null ? undefined : d.open}>
          {!works ? 'Your browser can’t encrypt on this address' : opened === null ? sealed || '…' : opened || '(empty)'}
        </code>
      </div>
      <button type="button" className={d.action} onClick={toggle} disabled={!works}>
        {opened === null
          ? <><LockOpen size={16} strokeWidth={1.75} aria-hidden="true" /> Open it with the key</>
          : <><Lock size={16} strokeWidth={1.75} aria-hidden="true" /> Lock it again</>}
      </button>
      <p className={d.note}>
        Encrypted just now, on this page, with AES-256-GCM: the method the vault uses. Nothing you type here is sent
        or saved.
      </p>
    </>
  )
}
