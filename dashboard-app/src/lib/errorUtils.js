import { useStore } from '@/store';
export function formatError(error) {
    if (error instanceof Error) {
        return error.message;
    }
    if (typeof error === 'string') {
        return error;
    }
    if (error && typeof error === 'object' && 'message' in error) {
        return String(error.message);
    }
    return 'An unexpected error occurred';
}
export async function catchAsyncError(asyncFn, errorKey) {
    try {
        return await asyncFn();
    }
    catch (error) {
        const { businessData } = useStore.getState();
        const errorMessage = formatError(error);
        useStore.setState({
            businessData: {
                ...businessData,
                errors: { ...businessData.errors, [errorKey]: errorMessage }
            }
        });
        throw error;
    }
}
