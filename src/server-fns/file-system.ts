// // node_modules
// import { createServerFn } from '@tanstack/react-start'
// import { readdir } from 'fs/promises'
// import { z } from 'zod'

// export const getDirInputSchema = z.object({ dir: z.string().min(1) })

// export type GetDirInput = z.infer<typeof getDirInputSchema>

// // export const getDirServerFn = createServerFn({
// //   method: 'GET',
// // })
// //     .inputValidator(getDirInputSchema)
// //     .handler(async ({ data: { dir }}) => {
// //         const read = await readdir(dir, { recursive: true })

// //         return read
// //     })

