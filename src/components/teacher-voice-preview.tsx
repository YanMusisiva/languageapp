"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Loader2, Play, Volume2 } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { generateVoicePreviewsAction } from "@/actions/generation";
import type { Teacher } from "@/lib/data";

type TeacherVoicePreviewProps = {
  teacher: Teacher;
  language: "French" | "English";
};

export default function TeacherVoicePreview({ teacher, language }: TeacherVoicePreviewProps) {
  const { t } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePreview = async () => {
    setIsLoading(true);
    setError(null);
    setAudioUrl(null);

    const sampleSentence = language === "French"
      ? "Le rapide renard brun saute par-dessus le chien paresseux."
      : "The quick brown fox jumps over the lazy dog.";

    try {
      const result = await generateVoicePreviewsAction({
        teachers: [teacher.voiceId],
        sampleSentence: sampleSentence,
      });

      const url = result[teacher.voiceId];
      if (url) {
        setAudioUrl(url);
      } else {
        throw new Error("No audio data returned");
      }
    } catch (err) {
      setError(t('course.voice_preview.error'));
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <h4 className="font-semibold">{t('course.voice_preview.title')}</h4>
      <p className="text-sm text-muted-foreground">{t('course.voice_preview.instructions')}</p>
      
      {!audioUrl && (
        <Button onClick={handlePreview} disabled={isLoading} className="w-full">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Play className="mr-2 h-4 w-4" />
          )}
          {isLoading ? t('course.voice_preview.generating_voice') : `${t('course.voice_preview.listen_to')} ${teacher.name}`}
        </Button>
      )}

      {audioUrl && (
        <div className="flex items-center gap-2">
            <audio src={audioUrl} controls className="w-full h-10">
                Your browser does not support the audio element.
            </audio>
        </div>
      )}

      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
