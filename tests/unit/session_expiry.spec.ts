/**
 * AUTH_REFRESH_TOKEN_EXPIRY parsing.
 *
 * The key used to be read with `parseInt`, which turns the hub's `7d` into 7
 * seconds — a refresh token that dies before the first hourly refresh. These
 * specs pin the jose forms the hub accepts and the 7-day fallback.
 */
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { durationSeconds, refreshTokenMaxAge, REFRESH_TOKEN_FALLBACK_MAX_AGE } from '../../shared/utils/session'

describe('durationSeconds', () => {
  it('reads every jose unit', () => {
    assert.equal(durationSeconds('900', 1), 900)
    assert.equal(durationSeconds('900s', 1), 900)
    assert.equal(durationSeconds('15m', 1), 900)
    assert.equal(durationSeconds('12h', 1), 43200)
    assert.equal(durationSeconds('7d', 1), 604800)
  })

  it('falls back on anything it cannot read', () => {
    assert.equal(durationSeconds(undefined, 42), 42)
    assert.equal(durationSeconds('', 42), 42)
    assert.equal(durationSeconds('forever', 42), 42)
    assert.equal(durationSeconds('0d', 42), 42)
  })
})

describe('refreshTokenMaxAge', () => {
  it('honours the configured lifetime', () => {
    assert.equal(refreshTokenMaxAge('1d'), 86400)
    assert.equal(refreshTokenMaxAge('30d'), 2592000)
  })

  it('defaults to 7 days', () => {
    assert.equal(REFRESH_TOKEN_FALLBACK_MAX_AGE, 7 * 24 * 60 * 60)
    assert.equal(refreshTokenMaxAge(undefined), REFRESH_TOKEN_FALLBACK_MAX_AGE)
    assert.equal(refreshTokenMaxAge('nope'), REFRESH_TOKEN_FALLBACK_MAX_AGE)
  })
})
