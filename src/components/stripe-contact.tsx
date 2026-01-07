"use client";

import { useState } from 'react';
import { Button } from './ui/button';
import { CreditCard } from 'lucide-react';
import StripeContactModal from './stripe-contact-modal';
import { useLanguage } from '@/contexts/language-context';

export default function StripeContact() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { t } = useLanguage();

    return (
        <div>
            <Button variant="outline" className="w-full" onClick={() => setIsModalOpen(true)}>
                <CreditCard className="mr-2 h-4 w-4" />
                {t('course.contact_teacher')}
            </Button>
            <StripeContactModal isOpen={isModalOpen} onOpenChange={setIsModalOpen} />
        </div>
    )
}
