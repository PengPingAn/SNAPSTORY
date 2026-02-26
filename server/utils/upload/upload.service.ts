// server/services/upload.service.ts
import path from 'path'
import { createDefaultStorageProvider } from '../../infrastructure/storage/storage.factory'

function normalizeAlbumPath(input: string) {
  return input
    .replace(/\\/g, '/') // 防止 Windows 反斜杠
    .replace(/^\/+/, '') // 去掉开头的 /
    .replace(/\/+$/, '') // 去掉结尾的 /
}

export async function uploadImageToAlbum(options: {
  albumPath: string // e.g. test
  buffer: Buffer
  filename: string
  mimeType?: string
  variant?: 'originals' | 'thumbs'
}) {
  const { albumPath, buffer, filename, mimeType, variant = 'originals' } = options

  const ext = path.extname(filename)
  const name = `${Date.now()}${ext}`

  const cleanAlbumPath = normalizeAlbumPath(albumPath)

  // ✅ storagePath 是 provider 唯一关心的东西
  const storagePath = path.posix.join(cleanAlbumPath, variant, name)

  const storage = await createDefaultStorageProvider()

  return storage.uploadBuffer(buffer, storagePath, mimeType)
}
