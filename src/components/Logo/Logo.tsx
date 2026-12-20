import React from 'react'

/** The Eternivity mark: one unbroken loop, drawn flat in the accent. */
export function LogoMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 16c-2.6-3.9-5-5.8-7.6-5.8a5.8 5.8 0 0 0 0 11.6c2.6 0 5-1.9 7.6-5.8Zm0 0c2.6 3.9 5 5.8 7.6 5.8a5.8 5.8 0 0 0 0-11.6c-2.6 0-5 1.9-7.6 5.8Z"
        stroke="var(--accent)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Logo() {
  return (
    <>
      <LogoMark />
      <span>Eternivity</span>
    </>
  )
}
