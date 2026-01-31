export const logEvent = (event: string, payload?: any) => {
  console.log(`[EVENT] ${event}`, payload || '')
}
