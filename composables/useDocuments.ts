const files = import.meta.glob<string>('/content/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
})

export function useDocuments() {
  const { locale } = useI18n()

  return computed(() => {
    const prefix = `/content/${locale.value}/`
    const documents = new Map<string, string>()
    for (const [path, markdown] of Object.entries(files)) {
      if (path.startsWith(prefix)) {
        documents.set(path.slice(prefix.length, -'.md'.length), markdown)
      }
    }
    return documents
  })
}
