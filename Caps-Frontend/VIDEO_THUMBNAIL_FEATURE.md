# Video Thumbnail Feature

This feature automatically captures and saves video thumbnails to Firebase Storage when videos are processed.

## How It Works

### 1. Thumbnail Generation
When a video is exported in the editor, the system:
- Captures a frame from the video at 1 second
- Uploads it to Firebase Storage at `thumbnails/{userId}/{videoId}.jpg`
- Updates the video document in Firestore with the `thumbnailUrl` field

### 2. Display
On the projects dashboard (`Projects.jsx`):
- If a video has a `thumbnailUrl`, it displays the thumbnail image
- If no thumbnail exists, it falls back to showing the video element

## Files Modified/Created

### New Files
- `src/utils/videoThumbnail.js` - Core thumbnail capture and upload functionality
- `src/utils/generateThumbnails.js` - Utility for generating thumbnails for existing videos

### Modified Files
- `src/components/editVideo/editor.jsx` - Added thumbnail generation after video export
- `src/components/editVideo/player.jsx` - Added thumbnail import (prepared for future use)
- `src/components/workspace/projectcontainer.jsx` - Updated to display thumbnails
- `src/components/workspace/project.jsx` - Pass thumbnailUrl to ProjectContainer component
- `src/components/projects/Projects.jsx` - Updated to display thumbnails (legacy projects page)
- `src/components/projects/ProjectContainer.jsx` - Pass thumbnailUrl to Project component (legacy)

## Usage

### Automatic Thumbnail Generation
Thumbnails are automatically generated when:
- A user exports a video from the editor (new videos)

### Manual Thumbnail Generation
To generate thumbnails for existing videos without thumbnails:

```javascript
// In browser console or a script
import { generateThumbnailsForUser } from '@/utils/generateThumbnails';

// Generate for all videos of a user
await generateThumbnailsForUser('user-firebase-uid');

// Generate for a single video
import { generateThumbnailForVideo } from '@/utils/generateThumbnails';
await generateThumbnailForVideo('user-id', 'video-id');
```

## Firebase Storage Structure

```
thumbnails/
  ├── {userId}/
  │   ├── {videoId1}.jpg
  │   ├── {videoId2}.jpg
  │   └── ...
```

## Firestore Data Structure

Video documents now include an optional `thumbnailUrl` field:

```javascript
{
  videoUrl: "https://...",
  thumbnailUrl: "https://firebasestorage.googleapis.com/.../thumbnails/...",
  createdAt: Timestamp,
  // ... other fields
}
```

## Performance Benefits

1. **Faster Loading**: Thumbnails load much faster than video elements
2. **Reduced Bandwidth**: Small JPEG images vs full video files
3. **Better UX**: Instant preview of video content
4. **Mobile Friendly**: Significantly better performance on mobile devices

## Configuration

You can adjust the thumbnail capture settings in `videoThumbnail.js`:
- **Time**: Change the `timeInSeconds` parameter (default: 1 second)
- **Quality**: Adjust JPEG quality (default: 0.8 = 80%)
- **Format**: Can be changed from JPEG to PNG if needed

## Error Handling

The thumbnail generation includes comprehensive error handling:
- If thumbnail generation fails, the video export still succeeds
- Errors are logged to console for debugging
- The UI gracefully falls back to video element if thumbnail is missing
