// node_modules 
import { useQuery, UseQueryResult } from '@tanstack/react-query'

// stores
import { Query } from '@/lib/store'

// clients
// import { useServerFn } from '@tanstack/react-start'
// import { getDirServerFn, GetDirInput } from '@/server-fns/file-system'

export const createGetDirQueryKey = (dir: string) => [
    'getDir',
    dir
]

export type GetDirQuery = Query<
    UseQueryResult<string[], Error>
>

export const useGetDirQuery = ({ dir }: { dir: string }): GetDirQuery => {
    // const getDir = useServerFn(getDirServerFn)

    const query = useQuery({
        queryKey: createGetDirQueryKey(dir),
        queryFn: async () => {
            // return await getDir({ data: { dir } })
            return []
        },
        enabled: dir !== undefined
    },)

    return {
        query,
    }
}
