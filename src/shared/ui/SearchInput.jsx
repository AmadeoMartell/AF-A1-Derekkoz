import { useEffect, useEffectEvent, useRef, useState } from 'react'

export function SearchInput({ value, delay, onChange, ...props }) {
  const [text, setText] = useState(value)
  const sent = useRef(value)
  const send = useEffectEvent(() => {
    sent.current = text
    onChange(text)
  })

  useEffect(() => {
    if (value === sent.current) return
    sent.current = value
    setText(value)
  }, [value])

  useEffect(() => {
    if (text === sent.current) return
    const timer = setTimeout(() => send(), delay)
    return () => clearTimeout(timer)
  }, [text, delay])

  return <input type="search" value={text} onChange={(e) => setText(e.target.value)} {...props} />
}
