'use client';

export default function LoadingSpinner({ message = 'Loading...' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center gap-3 py-8">
      <div className="h-8 w-8 animate-spin rounded-full border-3 border-gray-200 border-t-purple" />
      <p className="text-sm text-gray-500 font-medium">{message}</p>
    </div>
  );
}
