"use client";

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Loader2, CheckCircle, Smartphone } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

type StripeContactModalProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export default function StripeContactModal({ isOpen, onOpenChange }: StripeContactModalProps) {
  const { t } = useLanguage();
  const [paymentState, setPaymentState] = useState<'idle' | 'processing' | 'success'>('idle');

  const handlePayment = () => {
    setPaymentState('processing');
    setTimeout(() => {
      setPaymentState('success');
    }, 2000);
  };

  const handleClose = (open: boolean) => {
    if (!open) {
      setTimeout(() => {
        setPaymentState('idle');
      }, 300);
    }
    onOpenChange(open);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent>
        {paymentState === 'success' ? (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CheckCircle className="h-6 w-6 text-green-500" />
                {t('payment.success_title')}
              </DialogTitle>
              <DialogDescription>
                {t('payment.success_description')}
              </DialogDescription>
            </DialogHeader>
            <div className="p-4 bg-secondary rounded-lg flex items-center gap-4">
              <Smartphone className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-semibold">{t('payment.whatsapp')}</p>
                <p className="text-lg font-mono">+1 (555) 123-4567</p>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={() => handleClose(false)}>Close</Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>{t('payment.title')}</DialogTitle>
              <DialogDescription>
                {t('payment.description')}
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              {/* Mock stripe element */}
              <div className="w-full h-10 rounded-md border border-input bg-background/50 flex items-center justify-between px-3">
                <p className="text-sm text-muted-foreground">**** **** **** 4242</p>
                <p className="text-sm text-muted-foreground">12/26</p>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handlePayment} disabled={paymentState === 'processing'} className="w-full">
                {paymentState === 'processing' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {paymentState === 'processing' ? t('payment.processing') : t('payment.pay_button')}
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
