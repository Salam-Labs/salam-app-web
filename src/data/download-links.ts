export const downloadLinks = {
  "google-play": {
    name: "Google Play Store",
    subText: "Download on",
    href: "https://play.google.com/store/apps/details?id=com.salamlabs.salamapp",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" class="w-7 md:w-8" viewBox="0 0 512 512"><path fill="currentColor" d="M48 59.49v393a4.33 4.33 0 0 0 7.37 3.07L260 256L55.37 56.42A4.33 4.33 0 0 0 48 59.49ZM345.8 174L89.22 32.64l-.16-.09c-4.42-2.4-8.62 3.58-5 7.06l201.13 192.32ZM84.08 472.39c-3.64 3.48.56 9.46 5 7.06l.16-.09L345.8 338l-60.61-57.95ZM449.38 231l-71.65-39.46L310.36 256l67.37 64.43L449.38 281c19.49-10.77 19.49-39.23 0-50Z"/></svg>`,
  },
  "app-store": {
    name: "Apple App Store",
    subText: "Download on",
    href: "https://apps.apple.com/app/id1629159763?platform=iphone",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" class="w-7 md:w-8" viewBox="0 0 24 24"><path fill="currentColor" d="M17.05 20.28c-.98.95-2.05.8-3.08.35c-1.09-.46-2.09-.48-3.24 0c-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8c1.18-.24 2.31-.93 3.57-.84c1.51.12 2.65.72 3.4 1.8c-3.12 1.87-2.38 5.98.48 7.13c-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25c.29 2.58-2.34 4.5-3.74 4.25z"/></svg>`,
  },
  "microsoft-store": {
    name: "Microsoft Store",
    subText: "Get it from",
    href: "https://apps.microsoft.com/detail/9n1jc7g1j9wp?hl=en-GB&gl=CA",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 md:w-7 md:h-7" viewBox="0 0 24 24"><path fill="currentColor" d="M0 0h11.233v11.233H0zm12.767 0H24v11.233H12.767zM0 12.767h11.233V24H0zm12.767 0H24V24H12.767z"/></svg>`,
  },
} as const;

export type DownloadLinkSlug = keyof typeof downloadLinks;

export const downloadLinkSlugs = Object.keys(
  downloadLinks,
) as DownloadLinkSlug[];

export function getDownloadLink(slug: DownloadLinkSlug) {
  return downloadLinks[slug];
}

export function getDownloadLinks(
  slugs: readonly DownloadLinkSlug[] = downloadLinkSlugs,
) {
  return slugs.map((slug) => downloadLinks[slug]).filter(Boolean);
}
