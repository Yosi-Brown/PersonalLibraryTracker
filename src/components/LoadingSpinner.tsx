import { Loader2 } from 'lucide-react';

export function LoadingSpinner() {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-3 py-16">
      <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      <p className="text-sm text-gray-600">Loading books...</p>
    </div>
  );
}
