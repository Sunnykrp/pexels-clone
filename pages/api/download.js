export default async function handler(req, res) {
  const { url, name } = req.query
  if (!url) {
    res.status(400).send('Missing url')
    return
  }

  try {
    // Stream the image through the server so browsers will download it with a proper header
    const response = await fetch(url)
    if (!response.ok) {
      res.status(502).send('Failed to fetch image')
      return
    }

    const contentType = response.headers.get('content-type') || 'application/octet-stream'
    res.setHeader('Content-Type', contentType)
    const filename = name || 'image'
    res.setHeader('Content-Disposition', `attachment; filename="${filename.replace(/\"/g, '')}"`)

    // Simpler, reliable fallback: buffer the response and send it.
    // For demo purposes this is acceptable; for production consider streaming.
    const arrayBuffer = await response.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    res.setHeader('Content-Length', buffer.length)
    res.end(buffer)
  } catch (err) {
    console.error('download proxy error', err)
    res.status(500).send('Server error')
  }
}
