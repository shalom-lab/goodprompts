/** Prefix added to the textual prompt (detail modal + copy). */
const PREFIX_TAIL = '提示词如下。更多提示词请关注【图美AI】小红书号获取'

/**
 * Build the copyable / displayed prompt text.
 * `relayWords` is the entry's reply_keyword (口令). Never emit the
 * literal "relay_words" when the value is missing.
 */
export function formatPromptText(
  content: string,
  relayWords?: string | null,
): string {
  const relay = relayWords?.trim() ?? ''
  const prefix = relay ? `${relay} ${PREFIX_TAIL}` : PREFIX_TAIL
  const body = content ?? ''
  if (!body) return prefix
  return `${prefix}\n\n${body}`
}
