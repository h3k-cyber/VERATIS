'use client';

import { useState } from 'react';

interface AccessRequest {
  id: string;
  full_name: string;
  email: string;
  company_name: string | null;
  website_url: string | null;
  business_type: string | null;
  message: string | null;
  status: string;
  reviewed_at: string | null;
  created_at: string;
}

interface AccessRequestModalProps {
  request: AccessRequest | null;
  isOpen: boolean;
  onClose: () => void;
  onAction: (action: 'accept' | 'accept_with_password' | 'decline' | 'resend_invitation', adminPassword?: string) => Promise<void>;
}

export function AccessRequestModal({ request, isOpen, onClose, onAction }: AccessRequestModalProps) {
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [confirmAction, setConfirmAction] = useState<'accept' | 'accept_with_password' | 'decline' | null>(null);
  const [adminPassword, setAdminPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  if (!isOpen || !request) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'accepted': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'declined': return 'bg-red-500/10 text-red-500 border-red-500/20';
      default: return 'bg-white/5 text-white/70 border-white/10';
    }
  };

  const handleAction = async (action: 'accept' | 'accept_with_password' | 'decline' | 'resend_invitation') => {
    if (action === 'accept' || action === 'accept_with_password' || action === 'decline') {
      setConfirmAction(action);
      setAdminPassword('');
      return;
    }

    await executeAction(action);
  };

  const executeAction = async (action: 'accept' | 'accept_with_password' | 'decline' | 'resend_invitation') => {
    setActionLoading(action);
    setError(null);
    setSuccess(null);

    try {
      await onAction(action, adminPassword || undefined);
      setSuccess(`${action.charAt(0).toUpperCase() + action.slice(1).replace('_', ' ')} action completed successfully.`);
      setTimeout(() => {
        onClose();
        setSuccess(null);
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Action failed');
    } finally {
      setActionLoading(null);
      setConfirmAction(null);
      setAdminPassword('');
    }
  };

  const handleConfirm = () => {
    if (confirmAction) {
      executeAction(confirmAction);
    }
  };

  const canAccept = request.status === 'pending';
  const canDecline = request.status === 'pending';
  const canResend = request.status === 'accepted';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-[#111827] border border-white/10 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <div>
            <h2 className="text-xl font-bold text-[#F1F5F9]">Access Request Details</h2>
            <p className="text-sm text-[#94A3B8] mt-1">{request.email}</p>
          </div>
          <button
            onClick={onClose}
            disabled={actionLoading !== null}
            className="text-[#94A3B8] hover:text-white transition-colors p-1"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Status Badge */}
          <div className="flex items-center gap-4">
            <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full border ${getStatusColor(request.status)}`}>
              {request.status}
            </span>
            <span className="text-xs text-[#94A3B8]">Submitted {new Date(request.created_at).toLocaleDateString()}</span>
            {request.reviewed_at && (
              <span className="text-xs text-[#94A3B8]">Reviewed {new Date(request.reviewed_at).toLocaleDateString()}</span>
            )}
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs uppercase tracking-wider text-[#94A3B8]">Customer Name</label>
              <p className="text-[#F1F5F9] font-medium">{request.full_name}</p>
            </div>
            <div className="space-y-1">
              <label className="text-xs uppercase tracking-wider text-[#94A3B8]">Email</label>
              <p className="text-[#F1F5F9] font-medium">{request.email}</p>
            </div>
            <div className="space-y-1">
              <label className="text-xs uppercase tracking-wider text-[#94A3B8]">Company</label>
              <p className="text-[#F1F5F9]">{request.company_name || 'Not provided'}</p>
            </div>
            <div className="space-y-1">
              <label className="text-xs uppercase tracking-wider text-[#94A3B8]">Website</label>
              <p className="text-[#F1F5F9]">{request.website_url || 'Not provided'}</p>
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="text-xs uppercase tracking-wider text-[#94A3B8]">Business Type</label>
              <p className="text-[#F1F5F9]">{request.business_type || 'Not provided'}</p>
            </div>
          </div>

          {request.message && (
            <div className="space-y-1">
              <label className="text-xs uppercase tracking-wider text-[#94A3B8]">Additional Information</label>
              <p className="text-[#F1F5F9] bg-white/5 p-4 rounded-lg whitespace-pre-wrap">{request.message}</p>
            </div>
          )}

          {/* Error/Success Messages */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-lg text-sm">
              {success}
            </div>
          )}

          {/* Confirmation Dialog */}
          {confirmAction && (
            <div className="bg-white/5 border border-white/10 rounded-lg p-6 animate-in fade-in">
              <h3 className="text-lg font-bold mb-2">
                {confirmAction === 'accept' ? 'Accept Request (Invitation)' :
                 confirmAction === 'accept_with_password' ? 'Accept Request (Set Password)' :
                 'Decline Request'}
              </h3>
              <p className="text-[#94A3B8] mb-4">
                {confirmAction === 'accept'
                  ? `Accept the access request for ${request.full_name} (${request.email})? An invitation will be sent to create their account.`
                  : confirmAction === 'accept_with_password'
                  ? `Accept the access request for ${request.full_name} (${request.email}) and create their account with a password? The password will be emailed to them.`
                  : `Decline the access request for ${request.full_name} (${request.email})? This cannot be undone.`}
              </p>

              {confirmAction === 'accept_with_password' && (
                <div className="mb-4">
                  <label className="block text-xs uppercase tracking-wider text-[#94A3B8] mb-1">
                    Admin Password (optional - leave blank to auto-generate)
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="Auto-generate secure password"
                      className="w-full bg-white/5 border border-white/10 text-white px-3 py-2 rounded-lg focus:outline-none focus:border-[#3457D5] pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-white"
                    >
                      {showPassword ? '🙈' : '👁️'}
                    </button>
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-1">Leave blank to auto-generate a secure 12-char password</p>
                </div>
              )}

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => { setConfirmAction(null); setAdminPassword(''); }}
                  className="px-4 py-2 text-sm font-medium text-[#94A3B8] bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={actionLoading === confirmAction}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    confirmAction === 'decline'
                      ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20'
                      : 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20'
                  }`}
                >
                  {actionLoading === confirmAction ? 'Processing...' : confirmAction === 'decline' ? 'Decline' : 'Accept'}
                </button>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          {!confirmAction && (
            <div className="flex flex-wrap gap-3 pt-4 border-t border-white/5">
              {canAccept && (
                <button
                  onClick={() => handleAction('accept')}
                  disabled={actionLoading === 'accept'}
                  className="flex-1 min-w-[120px] px-4 py-2 text-sm font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-lg hover:bg-emerald-500/20 transition-colors disabled:opacity-50"
                >
                  {actionLoading === 'accept' ? 'Accepting...' : 'Accept (Invite)'}
                </button>
              )}
              {canAccept && (
                <button
                  onClick={() => handleAction('accept_with_password')}
                  disabled={actionLoading === 'accept_with_password'}
                  className="flex-1 min-w-[120px] px-4 py-2 text-sm font-medium bg-[#3457D5]/10 text-[#3457D5] border border-[#3457D5]/20 rounded-lg hover:bg-[#3457D5]/20 transition-colors disabled:opacity-50"
                >
                  {actionLoading === 'accept_with_password' ? 'Creating...' : 'Accept (Set Password)'}
                </button>
              )}
              {canDecline && (
                <button
                  onClick={() => handleAction('decline')}
                  disabled={actionLoading === 'decline'}
                  className="flex-1 min-w-[120px] px-4 py-2 text-sm font-medium bg-red-500/10 text-red-500 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-colors disabled:opacity-50"
                >
                  {actionLoading === 'decline' ? 'Declining...' : 'Decline Request'}
                </button>
              )}
              {canResend && (
                <button
                  onClick={() => handleAction('resend_invitation')}
                  disabled={actionLoading === 'resend_invitation'}
                  className="flex-1 min-w-[120px] px-4 py-2 text-sm font-medium bg-[#3457D5]/10 text-[#3457D5] border border-[#3457D5]/20 rounded-lg hover:bg-[#3457D5]/20 transition-colors disabled:opacity-50"
                >
                  {actionLoading === 'resend_invitation' ? 'Sending...' : 'Resend Invitation'}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}