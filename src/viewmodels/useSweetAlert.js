/**
 * ViewModel: SweetAlert service
 * MVVM - Centralized SweetAlert2 wrapper
 */
import Swal from 'sweetalert2'

// Custom theme class applied to all SweetAlert modals
const swalThemed = Swal.mixin({
  customClass: {
    popup: 'swal-themed-popup',
    title: 'swal-themed-title',
    htmlContainer: 'swal-themed-html',
    confirmButton: 'swal-themed-confirm',
    cancelButton: 'swal-themed-cancel',
    denyButton: 'swal-themed-deny',
  },
  buttonsStyling: false,
  showClass: {
    popup: 'swal2-show swal-animate-in'
  },
  hideClass: {
    popup: 'swal2-hide swal-animate-out'
  }
})

/**
 * Show success notification
 */
export function alertSuccess(title, text = '') {
  return swalThemed.fire({
    icon: 'success',
    title,
    text,
    timer: 2500,
    timerProgressBar: true,
    showConfirmButton: false,
  })
}

/**
 * Show error notification
 */
export function alertError(title, text = '') {
  return swalThemed.fire({
    icon: 'error',
    title,
    text,
    confirmButtonText: 'OK',
  })
}

/**
 * Show warning notification
 */
export function alertWarning(title, text = '') {
  return swalThemed.fire({
    icon: 'warning',
    title,
    text,
    confirmButtonText: 'OK',
  })
}

/**
 * Show info notification
 */
export function alertInfo(title, text = '') {
  return swalThemed.fire({
    icon: 'info',
    title,
    text,
    confirmButtonText: 'Mengerti',
  })
}

/**
 * Show confirmation dialog (Delete, Logout, etc.)
 */
export function alertConfirm(title, text = '', confirmText = 'Ya, Lanjutkan', cancelText = 'Batal') {
  return swalThemed.fire({
    icon: 'warning',
    title,
    text,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    reverseButtons: true,
  })
}

/**
 * Show toast (small notification at top-right)
 */
export function toastSuccess(title) {
  return Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    customClass: {
      popup: 'swal-toast-popup',
    },
    didOpen: (toast) => {
      toast.onmouseenter = Swal.stopTimer
      toast.onmouseleave = Swal.resumeTimer
    }
  }).fire({ icon: 'success', title })
}

export function toastError(title) {
  return Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
    customClass: {
      popup: 'swal-toast-popup',
    },
  }).fire({ icon: 'error', title })
}

export function toastInfo(title) {
  return Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    customClass: {
      popup: 'swal-toast-popup',
    },
  }).fire({ icon: 'info', title })
}

export { swalThemed }
