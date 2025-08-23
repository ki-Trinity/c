
'use client';

import { Suspense } from 'react';
import OrderConfirmation from '@/components/OrderConfirmation';

function SuccessPageContent() {
  return (
    <div className="container mx-auto px-4 py-12">
      <OrderConfirmation />
    </div>
  );
}

export default function SuccessPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SuccessPageContent />
        </Suspense>
    )
}
