const ENTITIES: Record<string, string> = {
  nbsp: ' ',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  ndash: '–',
  mdash: '—',
  hellip: '…',
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
}

function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
    if (code[0] === '#') {
      const n = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10)
      return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : match
    }
    return ENTITIES[code.toLowerCase()] ?? match
  })
}

/**
 * Turns rich-text HTML from the partner portal editor (e.g. "<p>Mon to Fri</p><p>9am - 5pm</p>")
 * into plain text for places that print it as text. Paragraphs, list items and <br> become line
 * breaks (render with `whitespace-pre-line` to keep them); pass `singleLine` to join everything
 * into one line, e.g. for card summaries. Plain text without tags comes back unchanged apart
 * from trimmed whitespace.
 */
export function htmlToText(html: string | null | undefined, { singleLine = false } = {}): string {
  if (!html) return ''

  const text = decodeEntities(
    html
      .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<li[^>]*>/gi, '\n• ')
      .replace(/<\/(p|div|li|ul|ol|h[1-6]|blockquote|tr)>/gi, '\n')
      .replace(/<[^>]+>/g, ''),
  )

  const lines = text
    .split('\n')
    .map((line) => line.replace(/[ \t ]+/g, ' ').trim())
    .filter(Boolean)

  return singleLine ? lines.join(' ') : lines.join('\n')
}
