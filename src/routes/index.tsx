import { HybridFileBrowser, initialFileSystemTree } from '@/components/file-system'
// import { useGetDirQuery } from '@/stores/tanstack-query/queries/file-system/get-dir'
// import { AppLocalFilesDir } from '@/types/app'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {

    // const dirs = useGetDirQuery({ dir: AppLocalFilesDir })

    return (
        <div className="min-h-screen bg-background p-8 flex justify-center items-start">
            {/* {dirs.query.data} */}
            <HybridFileBrowser initialRoot={initialFileSystemTree} />
        </div>
    )
}
