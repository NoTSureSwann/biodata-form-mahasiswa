/**
 * ViewModel: Theme
 * MVVM - Composable for theme management (Light/Dark)
 */
import { ref, watch, onMounted } from 'vue'

const isDark = ref(true)

export function useTheme() {
  function initTheme() {
    const saved = localStorage.getItem('theme')
    if (saved) {
      isDark.value = saved === 'dark'
    } else {
      // Default to dark
      isDark.value = true
    }
    applyTheme()
  }

  function toggleTheme() {
    isDark.value = !isDark.value
    applyTheme()
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
  }

  watch(isDark, applyTheme)

  return {
    isDark,
    toggleTheme,
    initTheme
  }
}
