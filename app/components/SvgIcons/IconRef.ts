export enum IconRef {
  DevPeakInnovations = 'DevPeakInnovations',
  ChatGPT = 'ChatGPT',
  Claude = 'Claude',
  Perplexity = 'Perplexity',
  Gemini = 'Gemini',
  DeepSeek = 'DeepSeek',
  // Add more icons here as you create them
  // Example:
  // Search = 'Search',
  // User = 'User',
}

export type IconName = keyof typeof IconRef;

// This allows for both IconRef.Logo and 'Logo' as valid icon names
export type IconType = IconRef | IconName;

// For backward compatibility
export const IconRefs = IconRef;