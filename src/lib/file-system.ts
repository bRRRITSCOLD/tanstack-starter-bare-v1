
// /**
//  * Recursively creates all directories in the provided path if they do not exist.
//  * This function uses the 'recursive: true' option of fs.promises.mkdir,
//  * which is the standard way to perform this operation in modern Node.js.
//  * * @param directoryPath The full path of the directory to create (e.g., 'a/b/c').
//  * @returns A Promise that resolves to the path of the first directory created,
//  * or undefined if no directory was created (i.e., it already existed).
//  */
// async function createRecursiveDir(directoryPath: string): Promise<string | undefined> {
//     // Use path.resolve to ensure the path is absolute or fully qualified 
//     // before attempting creation.
//     const resolvedPath = path.resolve(directoryPath);
  
//     try {
//       console.log(`Attempting to create directory: ${resolvedPath}`);
      
//       // The recursive: true option handles creating all parent directories as needed.
//       // It returns undefined if the directory already exists.
//       const createdPath = await fs.mkdir(resolvedPath, { recursive: true });
  
//       if (createdPath) {
//         console.log(`Successfully created directory path starting at: ${createdPath}`);
//       } else {
//         console.log(`Directory already exists: ${resolvedPath}`);
//       }
      
//       return createdPath;
      
//     } catch (error) {
//       // Check if the error is due to a common issue like permissions or invalid characters
//       if (error instanceof Error && 'code' in error && error.code !== 'EEXIST') {
//         console.error(`Error creating directory ${resolvedPath}:`, error);
//         throw new Error(`Failed to create directory structure: ${error.message}`);
//       }
//       // If the error code is 'EEXIST' (already exists), the function behaves correctly
//       // due to the return value of fs.mkdir, but we catch other errors explicitly.
//       return undefined; 
//     }
//   }
  