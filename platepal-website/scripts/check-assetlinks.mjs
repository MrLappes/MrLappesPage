// Usage:
//   npm run check:assetlinks -- <build dir>   the build copied the file unchanged
//   npm run check:assetlinks -- --live        the live site serves it, without redirect
import { readFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const REL = '.well-known/assetlinks.json'
const LIVE_URL = `https://plate-pal.de/${REL}`
const MISSING_URL = 'https://plate-pal.de/.well-known/does-not-exist.json'
const TIMEOUT_MS = 10000
const source = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', REL)

export class CheckError extends Error {}

function fail(message) {
  throw new CheckError(message)
}

export function checkBuild(dir) {
  const built = join(dir, REL)
  if (!existsSync(built)) fail(`missing in ${dir}`)
  if (!readFileSync(built).equals(readFileSync(source))) fail(`differs from public/${REL}`)
  return 'copied, identical'
}

async function get(fetchImpl, url) {
  try {
    return await fetchImpl(url, { redirect: 'manual', signal: AbortSignal.timeout(TIMEOUT_MS) })
  } catch (e) {
    const reason = e?.name === 'TimeoutError' || e?.name === 'AbortError'
      ? `no answer from ${url} within ${TIMEOUT_MS / 1000} s`
      : `could not fetch ${url}: ${e?.cause?.code ?? e?.message ?? e}`
    return fail(reason)
  }
}

export async function checkLive(fetchImpl = fetch, warn = console.warn) {
  const res = await get(fetchImpl, LIVE_URL)
  if (res.status !== 200) fail(`${LIVE_URL} answered ${res.status}, expected 200 without redirect`)
  const type = res.headers.get('content-type') ?? ''
  if (!type.startsWith('application/json')) {
    warn(`assetlinks.json: warning, content-type is "${type}", application/json expected`)
  }
  let body
  try {
    body = JSON.parse(await res.text())
  } catch {
    fail('body is not JSON')
  }
  if (JSON.stringify(body) !== JSON.stringify(JSON.parse(readFileSync(source, 'utf8')))) {
    fail('live JSON differs from the repository file')
  }
  const other = await get(fetchImpl, MISSING_URL)
  try {
    if (JSON.stringify(JSON.parse(await other.text())) === JSON.stringify(body)) {
      fail('a missing file under .well-known answers with the assetlinks JSON')
    }
  } catch (e) {
    if (!(e instanceof SyntaxError)) throw e // an HTML SPA fallback for a missing file is fine
  }
  return `${res.status} ${type.split(';')[0]}, identical`
}

async function main(arg) {
  try {
    if (arg === '--live') console.log(`assetlinks.json: ${await checkLive()}`)
    else if (arg) console.log(`assetlinks.json: ${checkBuild(arg)}`)
    else fail('usage: check-assetlinks.mjs <build dir> | --live')
  } catch (e) {
    console.error(`assetlinks.json: ${e instanceof CheckError ? e.message : (e?.message ?? e)}`)
    process.exit(1)
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv[2])
