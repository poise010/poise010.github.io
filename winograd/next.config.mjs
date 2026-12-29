const exporting = process.env.STATIC_EXPORT === '1'
export default {
  devIndicators: false,
  ...(exporting ? { output: 'export', trailingSlash: true } : {}),
  images: { unoptimized: true },
}
