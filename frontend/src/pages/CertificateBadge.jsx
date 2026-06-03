import React from 'react';

function CertificateBadge({ certificate }) {
  if (!certificate) return null;

  return (
    <div className="mt-4 p-4 rounded-xl border border-green-200 bg-green-50">
      <h3 className="text-green-900 font-semibold">Certificate generated 🎉</h3>
      <p className="text-sm text-green-800 mt-1">
        Code: <span className="font-mono">{certificate.certificateCode}</span>
      </p>
      <p className="text-xs text-green-800 mt-1">
        Issued: {certificate.issuedAt ? new Date(certificate.issuedAt).toLocaleDateString() : '—'}
      </p>
    </div>
  );
}

export default CertificateBadge;

