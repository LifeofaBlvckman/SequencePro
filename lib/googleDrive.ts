// lib/googleDrive.ts - Client-side only version

export interface GoogleDriveFile {
  id: string;
  name: string;
  mimeType: string;
  webViewLink?: string;
  thumbnailLink?: string;
}

export class GoogleDriveService {
  private accessToken: string | null = null;

  // Initialize Google Drive service
  async init(): Promise<boolean> {
    if (typeof window === 'undefined') return false;
    
    // Check if we already have a token
    const savedToken = localStorage.getItem('google_drive_token');
    if (savedToken) {
      this.accessToken = savedToken;
      return true;
    }
    
    return false;
  }

  // Authenticate with Google Drive using OAuth2 implicit flow
  async authenticate(): Promise<boolean> {
    return new Promise((resolve) => {
      // For demo purposes, we'll simulate authentication
      // In production, you'd use Google Identity Services for Web
      const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || 'demo-client-id';
      
      alert(`🔐 Google Drive Authentication\n\nIn production, this would:\n1. Redirect to Google OAuth2\n2. Request drive.readonly scope\n3. Return access token\n\nClient ID: ${clientId}\n\nFor now, we'll simulate successful authentication.`);
      
      setTimeout(() => {
        // Mock authentication success
        const mockToken = 'mock-google-drive-token-' + Date.now();
        this.accessToken = mockToken;
        localStorage.setItem('google_drive_token', mockToken);
        resolve(true);
      }, 1500);
    });
  }

  // List video files from Google Drive (mock implementation)
  async listVideos(): Promise<GoogleDriveFile[]> {
    if (!this.accessToken) {
      await this.authenticate();
    }

    // Mock data - in production, you'd call the actual Google Drive API
    const mockFiles: GoogleDriveFile[] = [
      { 
        id: '1abc123hook', 
        name: 'awesome-hook-video.mp4', 
        mimeType: 'video/mp4',
        webViewLink: 'https://drive.google.com/file/d/1abc123hook/view',
        thumbnailLink: 'https://via.placeholder.com/150/3B82F6/FFFFFF?text=Hook+Video'
      },
      { 
        id: '2def456lead', 
        name: 'engaging-lead-video.mov', 
        mimeType: 'video/quicktime',
        webViewLink: 'https://drive.google.com/file/d/2def456lead/view',
        thumbnailLink: 'https://via.placeholder.com/150/10B981/FFFFFF?text=Lead+Video'
      },
      { 
        id: '3ghi789body', 
        name: 'content-body-video.avi', 
        mimeType: 'video/x-msvideo',
        webViewLink: 'https://drive.google.com/file/d/3ghi789body/view',
        thumbnailLink: 'https://via.placeholder.com/150/8B5CF6/FFFFFF?text=Body+Video'
      },
      { 
        id: '4jkl012promo', 
        name: 'product-promo-hook.mp4', 
        mimeType: 'video/mp4',
        webViewLink: 'https://drive.google.com/file/d/4jkl012promo/view',
        thumbnailLink: 'https://via.placeholder.com/150/3B82F6/FFFFFF?text=Promo+Hook'
      },
      { 
        id: '5mno345tutorial', 
        name: 'how-to-lead.mov', 
        mimeType: 'video/quicktime',
        webViewLink: 'https://drive.google.com/file/d/5mno345tutorial/view',
        thumbnailLink: 'https://via.placeholder.com/150/10B981/FFFFFF?text=Tutorial+Lead'
      }
    ];

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
    
    return mockFiles;
  }

  // Download file from Google Drive (mock implementation)
  async downloadFile(fileId: string, fileName: string): Promise<File> {
    if (!this.accessToken) {
      await this.authenticate();
    }

    // Mock download - in production, you'd fetch the actual file
    alert(`📥 Downloading from Google Drive\n\nFile: ${fileName}\nID: ${fileId}\n\nIn production, this would:\n1. Call Google Drive API to get download URL\n2. Fetch the actual video file\n3. Convert to File object\n\nFor now, we'll create a mock file.`);
    
    // Create a mock video file
    const mockVideoContent = `Mock video content for ${fileName}`;
    const blob = new Blob([mockVideoContent], { type: 'video/mp4' });
    const file = new File([blob], fileName, { type: 'video/mp4' });
    
    // Simulate download delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return file;
  }

  // Sign out from Google Drive
  signOut(): void {
    this.accessToken = null;
    localStorage.removeItem('google_drive_token');
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.accessToken;
  }
}

export const googleDriveService = new GoogleDriveService();