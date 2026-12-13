import { useEffect, useState } from 'react'
export default function useTyping(words, speed = 80, pause = 1400) {
  const [i, setI] = useState(0), [text, setText] = useState(''), [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i % words.length]
    const t = setTimeout(() => {
      if (!del) { setText(w.slice(0, text.length + 1)); if (text.length + 1 === w.length) setTimeout(() => setDel(true), pause) }
      else { setText(w.slice(0, text.length - 1)); if (text.length - 1 === 0) { setDel(false); setI(i + 1) } }
    }, del ? speed / 2 : speed)
    return () => clearTimeout(t)
  }, [text, del, i, words, speed, pause])
  return text
}
