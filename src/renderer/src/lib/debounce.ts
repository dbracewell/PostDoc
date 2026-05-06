/**
 * A type-safe debounce function.
 * @param func The function to debounce.
 * @param wait The delay in milliseconds.
 * @returns A debounced version of the function.
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null

  return function (this: any, ...args: Parameters<T>): void {
    const context = this

    // Clear the existing timer to reset the wait period
    if (timeout) {
      clearTimeout(timeout)
    }

    // Set a new timer
    timeout = setTimeout(() => {
      func.apply(context, args)
    }, wait)
  }
}
