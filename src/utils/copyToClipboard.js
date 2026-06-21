export const copyToClipboard = async (text) => {
  if (!text) {
    return
  }

  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
  }
}
