/** 从任意 unknown 里尽量提取 message/error 字符串（边界层工具） */
export function pickMessage(payload: unknown, fallback = 'Request failed'): string {
  if (!payload || typeof payload !== 'object') return fallback

  const obj = payload as Record<string, unknown>

  // 1) 顶层 message
  if (typeof obj.message === 'string' && obj.message.trim()) return obj.message

  // 2) data.message / data.error
  const data = obj.data
  if (data && typeof data === 'object') {
    const d = data as Record<string, unknown>
    if (typeof d.message === 'string' && d.message.trim()) return d.message
    if (typeof d.error === 'string' && d.error.trim()) return d.error
  }

  return fallback
}
