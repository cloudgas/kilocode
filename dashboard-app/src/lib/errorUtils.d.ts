export declare function formatError(error: unknown): string;
export declare function catchAsyncError(asyncFn: () => Promise<unknown>, errorKey: string): Promise<unknown>;
