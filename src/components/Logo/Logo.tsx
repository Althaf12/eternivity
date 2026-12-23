import React from 'react'

/** The Eternivity logo. */
export function LogoMark({ size = 28 }: { size?: number }) {
  return <img src="/logo/eternivity-mark.webp" alt="" width={size} height={size} />
}

export default function Logo() {
  return (
    <>
      <LogoMark />
      <span>Eternivity</span>
    </>
  )
}
