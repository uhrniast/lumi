import { CheckCircle, XCircle, Info } from 'lucide-react';

interface ToastProps {
  message: { msg: string; type: string } | null;
}

export default function Toast({ message }: ToastProps) {
  if (!message) return null;

  const icons = {
    success: <CheckCircle size={16} className="text-emerald-400" />,
    error: <XCircle size={16} className="text-red-400" />,
    info: <Info size={16} className="text-blue-400" />,
  };

  return (
    <div className="toast">
      <div
        className="flex items-center gap-2 px-4 py-3 rounded-2xl shadow-2xl text-sm font-medium"
        style={{
          background: 'rgba(15,15,20,0.9)',
          backdropFilter: 'blur(20px)',
          color: 'white',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          minWidth: '200px',
          maxWidth: '320px',
        }}
      >
        {icons[message.type as keyof typeof icons] || icons.info}
        <span>{message.msg}</span>
      </div>
    </div>
  );
}
