export function formatTimestamp(seconds: number): string {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    const ms = Math.floor((seconds % 1) * 1000)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`
  }
  
  export function pixelsToSeconds(pixels: number, pixelsPerSecond: number): number {
    return pixels / pixelsPerSecond
  }
  
  export function secondsToPixels(seconds: number, pixelsPerSecond: number): number {
    return seconds * pixelsPerSecond
  }
  
  