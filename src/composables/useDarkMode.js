import { useThemeStore } from '@/store/themeStore'
import { watch } from 'vue'

export function useDarkMode() {
  const themeStore = useThemeStore()

  watch(() => themeStore.darkMode, (newVal) => {
    document.body.classList.toggle('dark', newVal)
  }, { immediate: true })

  return {
    darkMode: themeStore.darkMode,
    toggleDarkMode: themeStore.toggleDarkMode
  }
}
