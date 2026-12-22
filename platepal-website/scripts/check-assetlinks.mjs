// Usage:
//   npm run check:assetlinks -- <build dir>   the build copied the file unchanged
//   npm run check:assetlinks -- --live        the live site serves it as JSON, without redirect
import { readFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const REL = '.well-known/assetlinks.json'
const LIVE_URL = `https://plate-pal.de/${REL}`
const MISSING_URL = 'https://plate-pal.de/.well-known/does-not-exist.json'
const source = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', REL)

function fail(message) {
  console.error(`assetlinks.json: ${message}`)
  process.exit(1)
}

function checkBuild(dir) {
  const built = join(dir, REL)
  if (!existsSync(built)) fail(`missing in ${dir}`)
  if (!readFileSync(built).equals(readFileSync(source))) fail(`differs from public/${REL}`)
  console.log('assetlinks.json: copied, identical')
}

async function checkLive() {
  const res = await fetch(LIVE_URL, { redirect: 'manual' })
  if (res.status !== 200) fail(`${LIVE_URL} answered ${res.status}, expected 200 without redirect`)
  const type = res.headers.get('content-type') ?? ''
  if (!type.startsWith('application/json')) fail(`content-type is "${type}", expected application/json`)
  let body
  try {
    body = JSON.parse(await res.text())
  } catch {
    fail('body is not JSON')
  }
  if (JSON.stringify(body) !== JSON.stringify(JSON.parse(readFileSync(source, 'utf8')))) {
    fail('live JSON differs from the repository file')
  }
  const other = await fetch(MISSING_URL, { redirect: 'manual' })
  const otherText = await other.text()
  try {
    if (JSON.stringify(JSON.parse(otherText)) === JSON.stringify(body)) {
      fail('a missing file under .well-known answers with the assetlinks JSON')
    }
  } catch (e) {
    if (e instanceof SyntaxError) {
      // an HTML SPA fallback for a missing file is fine
    } else throw e
  }
  console.log(`${res.status} ${type.split(';')[0]}, identical`)
}

const arg = process.argv[2]
if (arg === '--live') await checkLive()
else if (arg) checkBuild(arg)
else fail('usage: check-assetlinks.mjs <build dir> | --live')
