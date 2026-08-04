export function getErrorMessage(error, fallback = 'Please try again.') {
  return error?.data?.error?.message || error?.error || fallback;
}
