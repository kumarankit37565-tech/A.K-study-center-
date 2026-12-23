export async function requestBrowserFullscreen(
  element?: HTMLElement | null
): Promise<void> {
  if (typeof document === 'undefined') return;
  const target = element || document.documentElement;
  try {
    const anyTarget = target as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
      msRequestFullscreen?: () => Promise<void> | void;
    };
    if (!document.fullscreenElement) {
      if (anyTarget.requestFullscreen) {
        await anyTarget.requestFullscreen();
      } else if (anyTarget.webkitRequestFullscreen) {
        await anyTarget.webkitRequestFullscreen();
      } else if (anyTarget.msRequestFullscreen) {
        await anyTarget.msRequestFullscreen();
      }
    }
  } catch {
    // Fullscreen API may be blocked inside embedded mobile/preview iframes; CSS overlay fallback remains active.
  }
}

export async function exitBrowserFullscreen(): Promise<void> {
  if (typeof document === 'undefined') return;
  try {
    const anyDoc = document as Document & {
      webkitExitFullscreen?: () => Promise<void> | void;
      msExitFullscreen?: () => Promise<void> | void;
    };
    if (document.fullscreenElement) {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (anyDoc.webkitExitFullscreen) {
        await anyDoc.webkitExitFullscreen();
      } else if (anyDoc.msExitFullscreen) {
        await anyDoc.msExitFullscreen();
      }
    }
  } catch {
    // Ignore errors when exiting fullscreen in restricted environments
  }
}
