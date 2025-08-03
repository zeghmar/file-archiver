export interface FileData {
  id: string;
  name: string;
  type: string;
  size: number;
  folder: string;
  createdAt: string; // ISO string
  rawFile: File;
}

