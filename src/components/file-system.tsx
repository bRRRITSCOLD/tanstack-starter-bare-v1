import React, { useState, useMemo, useCallback } from 'react';
import { FileText, Folder, FolderOpen, ChevronRight, Home, ArrowLeft, Upload, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';

// --- Types ---

export interface FileNode {
  name: string;
  type: 'file';
  size: number;
  deletable?: boolean;
}

export interface DirectoryNode {
  name: string;
  type: 'directory';
  children?: (FileNode | DirectoryNode)[];
  deletable?: boolean;
}

export type TreeNode = FileNode | DirectoryNode;

// --- Initial Data Structure ---

export const initialFileSystemTree: DirectoryNode = {
  name: 'project-hybrid-app',
  type: 'directory',
  deletable: false,
  children: [
    {
      name: 'src',
      type: 'directory',
      deletable: false,
      children: [
        {
          name: 'components',
          type: 'directory',
          deletable: true,
          children: [
            { name: 'Button.tsx', type: 'file', size: 512, deletable: true },
            { name: 'Header.tsx', type: 'file', size: 800, deletable: true }
          ]
        },
        { name: 'utilities', type: 'directory', deletable: true, children: [
            { name: 'utils.ts', type: 'file', size: 300, deletable: true }
        ] },
        { name: 'App.jsx', type: 'file', size: 1024, deletable: false }
      ]
    },
    {
      name: 'public',
      type: 'directory',
      deletable: true,
      children: [
        { name: 'assets', type: 'directory', deletable: true, children: [
            { name: 'image.png', type: 'file', size: 5500, deletable: true }
        ]},
        { name: 'index.html', type: 'file', size: 2048, deletable: true }
      ]
    },
    { name: 'package.json', type: 'file', size: 800, deletable: false },
    { name: 'README.md', type: 'file', size: 1500, deletable: true }
  ]
};

// --- Helper function to get all descendant names ---
export const getAllDescendantNames = (node: TreeNode): string[] => {
  const names = [node.name];
  if (node.type === 'directory' && node.children) {
    node.children.forEach(child => {
      names.push(...getAllDescendantNames(child));
    });
  }
  return names;
};

// --- Breadcrumb Component ---

export interface FileBreadcrumbProps {
  path: string[];
  rootName: string;
  onNavigate: (path: string[]) => void;
}

export const FileBreadcrumb: React.FC<FileBreadcrumbProps> = ({ path, rootName, onNavigate }) => {
  const isRoot = path.length === 0;

  return (
    <div className="flex items-center space-x-1 text-sm p-3 bg-muted/50">
      
      {!isRoot && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onNavigate(path.slice(0, -1))}
          className="h-8 px-2"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          <span className="hidden sm:inline">Back</span>
        </Button>
      )}

      {!isRoot && <ChevronRight className="h-4 w-4 text-muted-foreground" />}

      <Button
        variant={isRoot ? "secondary" : "ghost"}
        size="sm"
        onClick={() => onNavigate([])}
        className="h-8 px-2"
      >
        <Home className="h-4 w-4" />
        <span className="ml-1 hidden sm:inline">{rootName}</span>
      </Button>

      {path.map((segment, index) => {
        const isLast = index === path.length - 1;
        const targetPath = path.slice(0, index + 1);
        
        return (
          <React.Fragment key={index}>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <Button
              variant={isLast ? "secondary" : "ghost"}
              size="sm"
              onClick={() => onNavigate(targetPath)}
              disabled={isLast}
              className="h-8 px-2 max-w-24 sm:max-w-none"
            >
              <span className="truncate">{segment}</span>
            </Button>
          </React.Fragment>
        );
      })}
    </div>
  );
};

// --- Node Component ---

export interface HybridNodeProps {
  node: TreeNode;
  onDrillDown: (name: string) => void;
  selectedItem: string | null;
  onSelect: (name: string) => void;
  depth?: number;
  selectedFiles: Set<string>;
  onToggleSelect: (name: string, allNames?: string[]) => void;
}

export const HybridNode: React.FC<HybridNodeProps> = ({ 
  node, 
  onDrillDown, 
  selectedItem, 
  onSelect, 
  depth = 0, 
  selectedFiles, 
  onToggleSelect 
}) => {
  const isDirectory = node.type === 'directory';
  const hasChildren = isDirectory && node.children && node.children.length > 0;
  const isDeletable = node.deletable !== false; // Default to true if not specified
  
  const [isExpanded, setIsExpanded] = useState(false);
  const isCurrentSelection = selectedItem === node.name;
  const isChecked = selectedFiles.has(node.name);

  const handleClick = (e: React.MouseEvent) => {
    // Don't toggle accordion if clicking on checkbox
    if ((e.target as HTMLElement).closest('[role="checkbox"]')) {
      return;
    }
    
    e.stopPropagation();
    onSelect(node.name);
    
    if (isDirectory) {
      setIsExpanded(!isExpanded);
    }
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    // Don't drill down if clicking on checkbox
    if ((e.target as HTMLElement).closest('[role="checkbox"]')) {
      return;
    }
    
    e.stopPropagation();
    if (isDirectory) {
      onDrillDown(node.name);
    }
  };

  const handleCheckboxChange = (checked: boolean) => {
    if (isDirectory) {
      // Get all descendant names
      const allNames = getAllDescendantNames(node);
      onToggleSelect(node.name, allNames);
    } else {
      onToggleSelect(node.name, [node.name]);
    }
  };
  
  const Icon = isDirectory 
    ? (isExpanded ? FolderOpen : Folder) 
    : FileText;
    
  const indentation = depth * 1.5; 

  return (
    <div className="text-sm">
      <div 
        className={`flex items-center py-1.5 px-3 rounded-md transition-colors cursor-pointer border select-none ${
          isCurrentSelection 
            ? "bg-accent border-accent-foreground/20" 
            : "hover:bg-accent/50 border-transparent"
        }`}
        style={{ paddingLeft: `${indentation + 0.5}rem` }}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
      >
        {isDirectory && hasChildren ? (
          <ChevronRight 
            className={`h-4 w-4 text-muted-foreground transition-transform duration-200 mr-2 ${
              isExpanded ? "rotate-90" : "rotate-0"
            }`}
          />
        ) : (
          <div className="h-4 w-4 mr-2" />
        )}

        <Icon className="h-4 w-4 flex-shrink-0 text-primary mr-2" />

        <span className="flex-1 truncate font-medium">
          {node.name}
        </span>
        
        <span className="text-xs text-muted-foreground w-16 text-right mr-3">
          {isDirectory 
            ? `${(node as DirectoryNode).children?.length || 0} items` 
            : `${((node as FileNode).size / 1024).toFixed(1)} KB`
          }
        </span>

        {isDeletable ? (
          <div 
            onClick={(e) => e.stopPropagation()} 
            onDoubleClick={(e) => e.stopPropagation()}
          >
            <Checkbox 
              checked={isChecked}
              onCheckedChange={handleCheckboxChange}
              className="h-4 w-4"
            />
          </div>
        ) : (
          <div className="h-4 w-4" />
        )}
      </div>

      {isDirectory && isExpanded && hasChildren && (
        <div className="ml-0">
          {(node as DirectoryNode).children!.map((child) => (
            <HybridNode 
              key={child.name} 
              node={child}
              onDrillDown={onDrillDown}
              selectedItem={selectedItem}
              onSelect={onSelect}
              depth={depth + 1}
              selectedFiles={selectedFiles}
              onToggleSelect={onToggleSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// --- Main Component ---

export interface HybridFileBrowserProps {
  initialRoot: DirectoryNode;
}

export const HybridFileBrowser: React.FC<HybridFileBrowserProps> = ({ initialRoot }) => {
  const [fileSystem, setFileSystem] = useState<DirectoryNode>(initialRoot);
  const [currentPath, setCurrentPath] = useState<string[]>([]); 
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set());
  const [isDragging, setIsDragging] = useState(false);

  const currentDir = useMemo(() => {
    let node: DirectoryNode = fileSystem;
    for (const segment of currentPath) {
      const child = node.children?.find(c => c.name === segment && c.type === 'directory') as DirectoryNode;
      if (child) {
        node = child;
      } else {
        return fileSystem;
      }
    }
    return node;
  }, [currentPath, fileSystem]);

  const children = currentDir.children || [];
  
  const handleDrillDown = (name: string) => {
    setCurrentPath([...currentPath, name]);
    setSelectedItem(null);
    setSelectedFiles(new Set());
  };
  
  const handleBreadcrumbNavigate = (newPath: string[]) => {
    setCurrentPath(newPath);
    setSelectedItem(null);
    setSelectedFiles(new Set());
  };

  const handleToggleSelect = (name: string, allNames: string[] = [name]) => {
    setSelectedFiles(prev => {
      const newSet = new Set(prev);
      const isRemoving = newSet.has(name);
      
      allNames.forEach(n => {
        if (isRemoving) {
          newSet.delete(n);
        } else {
          newSet.add(n);
        }
      });
      
      return newSet;
    });
  };

  const handleDelete = () => {
    if (selectedFiles.size === 0) return;

    const deleteFromNode = (node: DirectoryNode): DirectoryNode => {
      if (!node.children) return node;
      
      return {
        ...node,
        children: node.children
          .filter(child => !selectedFiles.has(child.name))
          .map(child => child.type === 'directory' ? deleteFromNode(child as DirectoryNode) : child)
      };
    };

    setFileSystem(deleteFromNode(fileSystem));
    setSelectedFiles(new Set());
  };

  const handleFileUpload = (files: FileList) => {
    const newFiles: FileNode[] = Array.from(files).map(file => ({
      name: file.name,
      type: 'file',
      size: file.size,
      deletable: true // Uploaded files are deletable by default
    }));

    const addFilesToNode = (node: DirectoryNode, path: string[]): DirectoryNode => {
      if (path.length === 0) {
        const existingNames = new Set((node.children || []).map(c => c.name));
        const uniqueFiles = newFiles.filter(f => !existingNames.has(f.name));
        return {
          ...node,
          children: [...(node.children || []), ...uniqueFiles]
        };
      }

      const [segment, ...rest] = path;
      return {
        ...node,
        children: node.children?.map(child => 
          child.name === segment && child.type === 'directory'
            ? addFilesToNode(child as DirectoryNode, rest)
            : child
        )
      };
    };

    setFileSystem(prev => addFilesToNode(prev, currentPath));
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files);
    }
  }, [currentPath]);

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files);
    }
  };

  return (
    <Card className="w-full max-w-2xl shadow-2xl overflow-hidden">
      
      <div className="p-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          Hybrid File Navigator
        </h3>
        <div className="flex items-center gap-2">
          {selectedFiles.size > 0 && (
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDelete}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete ({selectedFiles.size})
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => document.getElementById('file-upload')?.click()}
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload
          </Button>
          <input
            id="file-upload"
            type="file"
            multiple
            className="hidden"
            onChange={handleFileInputChange}
          />
        </div>
      </div>

      <Separator />

      <FileBreadcrumb 
        path={currentPath} 
        rootName={fileSystem.name}
        onNavigate={handleBreadcrumbNavigate} 
      />

      <Separator />
      
      <div 
        className={`p-4 space-y-1 max-h-[60vh] overflow-y-auto transition-colors relative ${
          isDragging ? 'bg-accent/20 border-2 border-dashed border-primary' : ''
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {isDragging && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm z-10 pointer-events-none">
            <div className="text-center">
              <Upload className="h-12 w-12 mx-auto mb-2 text-primary" />
              <p className="text-lg font-semibold">Drop files here to upload</p>
            </div>
          </div>
        )}
        
        {children.length > 0 ? (
          children.map((child) => (
            <HybridNode 
              key={child.name} 
              node={child} 
              onDrillDown={handleDrillDown}
              selectedItem={selectedItem}
              onSelect={setSelectedItem}
              depth={0}
              selectedFiles={selectedFiles}
              onToggleSelect={handleToggleSelect}
            />
          ))
        ) : (
          <div className="text-center py-10 text-muted-foreground">
            <Folder className="h-10 w-10 mx-auto mb-2" />
            <p>This directory is empty.</p>
            <p className="text-sm mt-2">Drag and drop files here or click Upload</p>
          </div>
        )}
      </div>
      
    </Card>
  );
};

// // --- App ---

// export default function App() {
//   return (
//     <div className="min-h-screen bg-background p-8 flex justify-center items-start">
//       <HybridFileBrowser initialRoot={initialFileSystemTree} />
//     </div>
//   );
// }