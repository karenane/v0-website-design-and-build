import sharp from 'sharp'
import fs from 'fs'
const boards = [
  ['/Users/karenane/Documents/Bulding trust.svg', 1930, 2281, 'overview'],
  ['/Users/karenane/Documents/Bulding trust Handling errors.svg', 1930, 1783, 'errors'],
  ['/Users/karenane/Documents/Bulding trust - 3.svg', 1930, 1170, 'out'],
]
for (const [src, w, h, name] of boards) {
  let svg = fs.readFileSync(src, 'utf8')
  const rect = `<rect width="${w}" height="${h}" fill="#FAF7F1"/>`
  if (!svg.includes(rect)) { console.log('NO BG RECT', name); continue }
  svg = svg.replace(rect, '') // drop background -> transparent
  const buf = Buffer.from(svg)
  await sharp(buf, { density: 220 }).png().toFile(`/tmp/carfy-svg/T-${name}.png`)
  // dark-composite preview of overview for legibility check
  console.log('OK transparent', name)
}
// composite overview-transparent onto dark page bg for legibility test
await sharp('/tmp/carfy-svg/T-overview.png')
  .resize({ width: 1400 })
  .flatten({ background: '#18181b' })
  .png().toFile('/tmp/carfy-svg/T-overview-on-dark.png')
console.log('done dark preview')
