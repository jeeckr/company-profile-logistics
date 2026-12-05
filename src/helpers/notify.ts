import Swal from 'sweetalert2'
import i18n from 'i18next'

// Shared notifications: a slide-in toast with an accent color, title, message,
// close button and a progress bar. Pauses while hovered. Styles: src/styles/sweet-alert.css
type Kind = 'success' | 'error' | 'info' | 'warning'

const toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  showCloseButton: true,
  timer: 4500,
  timerProgressBar: true,
  showClass: { popup: 'dh-toast-in' },
  hideClass: { popup: 'dh-toast-out' },
  didOpen: (el) => {
    el.addEventListener('mouseenter', Swal.stopTimer)
    el.addEventListener('mouseleave', Swal.resumeTimer)
  },
})

const show = (kind: Kind, text: string) =>
  toast.fire({
    icon: kind,
    title: i18n.t(`notification.${kind}`),
    text,
    customClass: {
      popup: `dh-toast dh-toast--${kind}`,
      title: 'dh-toast__title',
      htmlContainer: 'dh-toast__text',
      timerProgressBar: 'dh-toast__progress',
      closeButton: 'dh-toast__close',
    },
  })

export const notify = {
  success: (text: string) => show('success', text),
  error: (text: string) => show('error', text),
  info: (text: string) => show('info', text),
  warning: (text: string) => show('warning', text),
}

export default notify
