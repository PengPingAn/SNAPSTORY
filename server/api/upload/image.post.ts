// import { readMultipartFormData } from 'h3'
// import { readExif } from '../../utils/exif/readExif'
// import { saveImage } from '../../utils/upload/saveImage'

// export default defineEventHandler(async (event) => {
//   const formData = await readMultipartFormData(event)

//   if (!formData) {
//     throw createError({
//       statusCode: 400,
//       statusMessage: 'No form data',
//     })
//   }

//   const file = formData.find((i) => i.name === 'file')

//   if (!file || !file.data || !file.filename) {
//     throw createError({
//       statusCode: 400,
//       statusMessage: 'No file uploaded',
//     })
//   }

//   // 1️⃣ 保存图片
//   const savedPath = await saveImage(file.data, file.filename)

//   // 2️⃣ 尝试读取 EXIF（失败不报错）
//   let exif = null
//   try {
//     exif = await readExif(savedPath)
//     console.log(exif)
//   } catch {
//     exif = null
//   }

//   return {
//     success: true,
//     file: {
//       path: savedPath,
//       name: file.filename,
//       size: file.data.length,
//     },
//     exif, // 有就有，没有就是 null
//   }
// })

// server/api/uploads/image.post.ts
import { readMultipartFormData } from 'h3'
import { success } from '../../utils/response'
import { uploadImageToAlbum } from '../../utils/upload/upload.service'

export default defineEventHandler(async (event) => {
  const form = await readMultipartFormData(event)

  const albumPath = form?.find((f) => f.name === 'albumPath')?.data?.toString()

  if (!albumPath) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing album path',
    })
  }

  const file = form?.find((f) => f.name === 'file')

  if (!file || !file.data || !file.filename) {
    throw createError({
      statusCode: 400,
      statusMessage: 'No file',
    })
  }

  const result = await uploadImageToAlbum({
    albumPath,
    buffer: file.data,
    filename: file.filename,
    mimeType: file.type,
  })

  return success(result)
})
