/**
 * Represents a single item (file or directory) in the file system tree.
 */
type FSElement = {
    /** The name of the file or directory. */
    name: string;
    
    /** The type of the element. */
    type: 'file' | 'directory';
    
    /** * The list of children. 
     * This is REQUIRED for 'directory' and MUST NOT be present for 'file'.
     */
    children?: FSElement[];
    
    /** Optional metadata, e.g., file size. */
    size?: number; 
  }