import { execFile } from 'node:child_process'
import { mkdir, rename, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const run = promisify(execFile)
const root = fileURLToPath(new URL('..', import.meta.url))
const countryImages = [
  ['italy', 'src/assets/italy.avif'],
  ['uk', 'src/assets/uk.avif'],
  ['georgia', 'src/assets/georgia.avif'],
  ['malta', 'src/assets/malta.avif'],
  ['netherlands', 'src/assets/netherlands.webp'],
  ['germany', 'src/assets/germany.avif'],
  ['cyprus', 'src/assets/cyprus.avif'],
  ['austria', 'src/assets/austria.avif'],
]
const flags = [
  ['at', 'src/assets/flags/at.webp'],
  ['cy', 'src/assets/flags/cy.webp'],
  ['de', 'src/assets/flags/de.webp'],
  ['gb', 'src/assets/flags/gb.webp'],
  ['ge', 'src/assets/flags/ge.webp'],
  ['it', 'src/assets/flags/it.webp'],
  ['mt', 'src/assets/flags/mt.webp'],
  ['nl', 'src/assets/flags/nl.webp'],
]

const outputPath = (...parts) => path.join(root, ...parts)
const generateVariant = async (source, destination, width, quality) => {
  await mkdir(path.dirname(destination), { recursive: true })
  const args = [source, '-auto-orient', '-resize', `${width}x>`, '-strip']
  if (quality) args.push('-quality', String(quality))
  args.push(destination)
  await run('magick', args)
}
const assertByteBudget = async (file, budget) => {
  const { size } = await stat(file)
  if (size > budget) {
    throw new Error(`${path.relative(root, file)} is ${size} bytes; budget is ${budget}`)
  }
}

try {
  const { stdout: version } = await run('magick', ['-version'])
  console.log(version.split('\n')[0])

  for (const [slug, relativeSource] of countryImages) {
    const source = outputPath(relativeSource)
    for (const width of [320, 640, 960, 1280, 1600]) {
      const destination = outputPath(
        'src/assets/optimized/countries',
        `${slug}-${width}.avif`,
      )
      await generateVariant(source, destination, width, 60)
      await assertByteBudget(destination, width <= 960 ? 100_000 : 250_000)
    }
  }

  for (const [countryCode, relativeSource] of flags) {
    const source = outputPath(relativeSource)
    for (const width of [64, 128]) {
      const destination = outputPath(
        'src/assets/optimized/flags',
        `${countryCode}-${width}.webp`,
      )
      await generateVariant(source, destination, width, 86)
      await assertByteBudget(destination, 5_000)
    }
  }

  const logo = outputPath('public/kasyap_advisors.png')
  for (const width of [128, 256]) {
    await generateVariant(
      logo,
      outputPath('public/images/brand', `kashyap-advisors-${width}.webp`),
      width,
      86,
    )
    await assertByteBudget(
      outputPath('public/images/brand', `kashyap-advisors-${width}.webp`),
      20_000,
    )
  }

  const favicon = outputPath('public/favicon-64.png')
  await generateVariant(logo, favicon, 64)
  await assertByteBudget(favicon, 15_000)

  const optimizedLogo = outputPath('public/kasyap_advisors.optimized.png')
  await run('magick', [
    logo,
    '-strip',
    '-colors',
    '256',
    '-define',
    'png:compression-level=9',
    `PNG8:${optimizedLogo}`,
  ])
  await rename(optimizedLogo, logo)
  await assertByteBudget(logo, 50_000)

  console.log('Generated responsive destination, flag, and logo assets.')
} catch (error) {
  console.error(error.stderr || error.message)
  process.exitCode = 1
}
