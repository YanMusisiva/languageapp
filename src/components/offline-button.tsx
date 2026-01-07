"use client";

import { useToast } from "@/hooks/use-toast";
import { Button } from "./ui/button";
import { Download } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

type OfflineButtonProps = {
    courseId: string;
}

export default function OfflineButton({ courseId }: OfflineButtonProps) {
    const { toast } = useToast();
    const { t } = useLanguage();
    
    const handleDownload = () => {
        // In a real app, this would trigger service worker caching, etc.
        // For now, we just save to local storage and show a toast.
        const downloaded = JSON.parse(localStorage.getItem('langzona-offline-courses') || '[]');
        if (!downloaded.includes(courseId)) {
            downloaded.push(courseId);
            localStorage.setItem('langzona-offline-courses', JSON.stringify(downloaded));
        }

        toast({
            title: t('notifications.offline_success.title'),
            description: t('notifications.offline_success.description'),
        });
    }

    return (
        <Button variant="outline" className="w-full" onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" />
            {t('course.download_offline')}
        </Button>
    )
}
