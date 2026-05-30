import { useStore } from '@/store'

export function formatError(error: unknown): string {
  if (error instanceof Error) {
    return error.message
  }
  if (typeof error === 'string') {
    return error
  }
  if (error && typeof error === 'object' && 'message' in error) {
    return String(error.message)
  }
  return 'An unexpected error occurred'
}

export async function catchAsyncError(
  asyncFn: () => Promise<unknown>,
  errorKey: string
): Promise<unknown> {
  try {
    return await asyncFn()
  } catch (error) {
    const { businessData } = useStore.getState()
    const errorMessage = formatError(error)
    useStore.setState({
      businessData: {
        ...businessData,
        errors: { ...businessData.errors, [errorKey]: errorMessage }
      }
    })
    throw error
  }
}