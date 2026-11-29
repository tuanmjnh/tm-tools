/**
 * Refresh token lifetime in seconds.
 *
 * The value comes from `AUTH_REFRESH_TOKEN_EXPIRY`, which accepts the same jose
 * form the hub uses (`7d`, `12h`, `604800`). Bare numbers stay seconds, so an
 * older `.env` keeps working. `parseInt('7d')` would silently mean 7 seconds,
 * which is why this is parsed rather than cast.
 */
export const REFRESH_TOKEN_FALLBACK_MAX_AGE = 7 * 24 * 60 * 60

export function durationSeconds(expiry: string | undefined, fallbackSeconds: number): number {
  const match = String(expiry ?? '').trim().match(/^(\d+)\s*([smhd])?$/i)
  if (!match) return fallbackSeconds

  const amount = Number.parseInt(match[1] as string, 10)
  const unit = (match[2] || 's').toLowerCase()
  const multiplier = unit === 'm' ? 60 : unit === 'h' ? 3600 : unit === 'd' ? 86400 : 1
  const seconds = amount * multiplier

  return seconds > 0 ? seconds : fallbackSeconds
}

export function refreshTokenMaxAge(
  expiry: string | undefined,
  fallbackSeconds = REFRESH_TOKEN_FALLBACK_MAX_AGE
): number {
  return durationSeconds(expiry, fallbackSeconds)
}
