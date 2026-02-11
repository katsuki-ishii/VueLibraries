import { ref } from 'vue'

export function useFileUpload() {
  const isUploading = ref(false)
  const uploadProgress = ref(0)
  const uploadingFileName = ref('')

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 10) / 10 + ' ' + sizes[i]
  }

  const formatDate = () => {
    return new Date().toLocaleString('ja-JP', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).replace(/\//g, '-')
  }

  function uploadFiles(files, onFileUploaded) {
    Array.from(files).forEach((file, index) => {
      setTimeout(() => {
        isUploading.value = true
        uploadingFileName.value = file.name
        uploadProgress.value = 0

        const interval = setInterval(() => {
          uploadProgress.value += 10
          if (uploadProgress.value >= 100) {
            clearInterval(interval)

            const newItem = {
              id: Date.now() + index,
              name: file.name,
              type: 'ファイル',
              size: formatFileSize(file.size),
              date: formatDate(),
              status: '処理中'
            }

            setTimeout(() => {
              isUploading.value = false
              if (onFileUploaded) onFileUploaded(newItem, file.name)
            }, 300)
          }
        }, 200)
      }, index * 3000)
    })
  }

  return {
    isUploading,
    uploadProgress,
    uploadingFileName,
    uploadFiles,
  }
}
