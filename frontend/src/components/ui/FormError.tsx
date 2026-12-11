import { FiAlertTriangle } from 'react-icons/fi';

export default function FormError({ message }: { message: string | null }) {
  return (
    <div className="h-5" role="alert" aria-live="polite">
      {message && (
        <div className="text-red-600 text-sm font-bold flex items-center justify-center">
          <FiAlertTriangle className="inline mr-1" />
          {message}
        </div>
      )}
    </div>
  );
}
