import sharp from 'sharp'
import fs from 'fs'

const sizes = [192, 512]
const iconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="128" fill="#4f46e5"/>
  <text x="256" y="360" font-size="280" text-anchor="middle" fill="white">💼</text>
</svg>
`

async function generateIcons() {
  for (const size of sizes) {
    await sharp(Buffer.from(iconSvg))
      .resize(size, size)
      .png()
      .toFile(`public/icon-${size}x${size}.png`)

    console.log(`✓ Generated icon-${size}x${size}.png`)
  }

  // Favicon
  await sharp(Buffer.from(iconSvg))
    .resize(32, 32)
    .png()
    .toFile('public/favicon.ico')

  console.log('✓ Generated favicon.ico')

  // Apple touch icon
  await sharp(Buffer.from(iconSvg))
    .resize(180, 180)
    .png()
    .toFile('public/apple-touch-icon.png')

  console.log('✓ Generated apple-touch-icon.png')
}

generateIcons().catch(console.error)
