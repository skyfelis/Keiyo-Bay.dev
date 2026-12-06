export function usePageMetadata(title: string, description: string, type: 'website' | 'article' = 'website') {
  const siteName = 'Keiyo-Bay.dev'
  const shareTitle = title ? `${title} | ${siteName}` : siteName
  useHead({ title: title || undefined })
  useSeoMeta({
    description,
    ogTitle: shareTitle,
    ogDescription: description,
    ogType: type,
    twitterTitle: shareTitle,
    twitterDescription: description
  })
}
