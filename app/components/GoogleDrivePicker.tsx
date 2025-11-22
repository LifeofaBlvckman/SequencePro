'use client';
import { useState, useEffect } from 'react';
import { googleDriveService, GoogleDriveFile } from '../../lib/googleDrive';
import { VideoClip } from '../../types';
import { createVideoClip } from '../../lib/utils';
import { Cloud, Download, Video, Loader, LogOut, Check } from 'lucide-react';

interface GoogleDrivePickerProps {
  onFilesSelected: (clips: VideoClip[]) => void;
  type: 'hook' | 'lead' | 'body';
}

export default function GoogleDrivePicker({ onFilesSelected, type }: GoogleDrivePickerProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [files, setFiles] = useState<GoogleDriveFile[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Check authentication status on component mount
    const checkAuth = async () => {
      const authStatus = await googleDriveService.init();
      setIsAuthenticated(authStatus);
    };
    checkAuth();
  }, []);

  const loadDriveFiles = async () => {
    if (!isAuthenticated) {
      const authSuccess = await googleDriveService.authenticate();
      setIsAuthenticated(authSuccess);
      if (!authSuccess) return;
    }

    setIsLoading(true);
    try {
      const driveFiles = await googleDriveService.listVideos();
      setFiles(driveFiles);
    } catch (error) {
      console.error('Error loading files from Google Drive:', error);
      alert('Error loading files from Google Drive. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFileSelection = (fileId: string) => {
    const newSelected = new Set(selectedFiles);
    if (newSelected.has(fileId)) {
      newSelected.delete(fileId);
    } else {
      newSelected.add(fileId);
    }
    setSelectedFiles(newSelected);
  };

  const importSelectedFiles = async () => {
    if (selectedFiles.size === 0) return;

    setIsLoading(true);
    try {
      const clips: VideoClip[] = [];
      
      for (const fileId of selectedFiles) {
        const file = files.find(f => f.id === fileId);
        if (file) {
          const downloadedFile = await googleDriveService.downloadFile(file.id, file.name);
          const clip = createVideoClip(downloadedFile, type);
          clips.push(clip);
        }
      }

      onFilesSelected(clips);
      setSelectedFiles(new Set());
      
      // Show success message
      if (clips.length > 0) {
        alert(`✅ Successfully imported ${clips.length} file${clips.length > 1 ? 's' : ''} from Google Drive!`);
      }
    } catch (error) {
      console.error('Error importing files:', error);
      alert('Error importing files from Google Drive. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = () => {
    googleDriveService.signOut();
    setIsAuthenticated(false);
    setFiles([]);
    setSelectedFiles(new Set());
  };

  return (
    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Cloud className="h-5 w-5 text-blue-300" />
          <div>
            <h3 className="text-lg font-semibold text-white">Google Drive</h3>
            <p className="text-gray-400 text-sm">
              {isAuthenticated ? 'Connected' : 'Connect to import videos'}
            </p>
          </div>
        </div>
        
        {isAuthenticated && (
          <button
            onClick={signOut}
            className="p-2 text-gray-400 hover:text-red-300 transition-colors"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        )}
      </div>

      {!isAuthenticated ? (
        <button
          onClick={loadDriveFiles}
          disabled={isLoading}
          className="w-full py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 rounded-lg text-white transition-colors flex items-center justify-center space-x-2"
        >
          {isLoading ? (
            <Loader className="h-4 w-4 animate-spin" />
          ) : (
            <Cloud className="h-4 w-4" />
          )}
          <span>Connect Google Drive</span>
        </button>
      ) : (
        <div className="space-y-4">
          <div className="flex space-x-2">
            <button
              onClick={loadDriveFiles}
              disabled={isLoading}
              className="flex-1 py-2 bg-white/10 hover:bg-white/20 disabled:bg-white/5 rounded-lg text-white transition-colors flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <Loader className="h-4 w-4 animate-spin" />
              ) : (
                <Video className="h-4 w-4" />
              )}
              <span>Refresh Files</span>
            </button>
          </div>

          {files.length > 0 && (
            <>
              <div className="max-h-48 overflow-y-auto space-y-2">
                {files.map((file) => (
                  <div
                    key={file.id}
                    className={`flex items-center justify-between p-3 rounded-lg border transition-colors cursor-pointer ${
                      selectedFiles.has(file.id)
                        ? 'bg-blue-500/20 border-blue-500'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                    onClick={() => toggleFileSelection(file.id)}
                  >
                    <div className="flex items-center space-x-3 flex-1 min-w-0">
                      {file.thumbnailLink ? (
                        <img 
                          src={file.thumbnailLink} 
                          alt={file.name}
                          className="h-8 w-8 rounded object-cover flex-shrink-0"
                        />
                      ) : (
                        <Video className="h-4 w-4 text-gray-300 flex-shrink-0" />
                      )}
                      <div className="min-w-0 flex-1">
                        <span className="text-white text-sm font-medium block truncate">
                          {file.name}
                        </span>
                        <span className="text-gray-400 text-xs block">
                          {file.mimeType.split('/')[1].toUpperCase()}
                        </span>
                      </div>
                    </div>
                    {selectedFiles.has(file.id) && (
                      <Check className="h-4 w-4 text-blue-400 flex-shrink-0" />
                    )}
                  </div>
                ))}
              </div>

              {selectedFiles.size > 0 && (
                <button
                  onClick={importSelectedFiles}
                  disabled={isLoading}
                  className="w-full py-3 bg-green-500 hover:bg-green-600 disabled:bg-green-300 rounded-lg text-white transition-colors flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <Loader className="h-4 w-4 animate-spin" />
                  ) : (
                    <Download className="h-4 w-4" />
                  )}
                  <span>Import {selectedFiles.size} Selected File{selectedFiles.size > 1 ? 's' : ''}</span>
                </button>
              )}
            </>
          )}

          {files.length === 0 && !isLoading && (
            <p className="text-gray-400 text-sm text-center py-4">
              Click "Refresh Files" to load your Google Drive video files
            </p>
          )}
        </div>
      )}
    </div>
  );
}