'use client';
import toast from 'react-hot-toast';
/** Toast helpers (react-hot-toast). Messages must already be translated by the caller. */
export const notify = {
  success: (m, o) => toast.success(m, o),
  error: (m, o) => toast.error(m, o),
  info: (m, o) => toast(m, o),
};
export default notify;
