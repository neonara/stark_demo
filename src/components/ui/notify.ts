'use client';
import toast from 'react-hot-toast';
import type { ToastOptions } from 'react-hot-toast';

type ToastMessage = Parameters<typeof toast>[0];
/** Toast helpers (react-hot-toast). Messages must already be translated by the caller. */
export const notify = {
  success: (m: ToastMessage, o?: ToastOptions) => toast.success(m, o),
  error: (m: ToastMessage, o?: ToastOptions) => toast.error(m, o),
  info: (m: ToastMessage, o?: ToastOptions) => toast(m, o),
};
export default notify;
