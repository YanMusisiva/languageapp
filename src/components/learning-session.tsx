"use client";

import { useState, useEffect, useTransition } from 'react';
import type { Course, Question } from '@/lib/data';
import { selectQuestionAction } from '@/actions/generation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Loader2, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/language-context';
import Link from 'next/link';
import { Progress } from './ui/progress';

type UserHistoryItem = {
  questionId: string;
  correct: boolean;
  difficulty: number;
};

type LearningSessionProps = {
  course: Course;
  availableQuestions: Question[];
};

export default function LearningSession({ course, availableQuestions }: LearningSessionProps) {
  const { t } = useLanguage();
  const [isPending, startTransition] = useTransition();
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [remainingQuestions, setRemainingQuestions] = useState(availableQuestions);
  const [userHistory, setUserHistory] = useState<UserHistoryItem[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answerState, setAnswerState] = useState<'unanswered' | 'correct' | 'incorrect'>('unanswered');
  const [isSessionComplete, setIsSessionComplete] = useState(false);
  
  const progress = (userHistory.length / availableQuestions.length) * 100;

  useEffect(() => {
    if (remainingQuestions.length > 0) {
      fetchNextQuestion();
    } else {
      setIsSessionComplete(true);
    }
  }, [userHistory]);

  const fetchNextQuestion = () => {
    startTransition(async () => {
      const input = {
        userHistory,
        availableQuestions: remainingQuestions.map(q => ({
          questionId: q.questionId,
          text: q.text,
          difficulty: q.difficulty
        }))
      };
      
      const result = await selectQuestionAction(input);
      if ('error' in result) {
        console.error(result.error);
        // Fallback to random question
        const randomQuestion = remainingQuestions[Math.floor(Math.random() * remainingQuestions.length)];
        setCurrentQuestion(randomQuestion);
      } else {
        const nextQuestion = remainingQuestions.find(q => q.questionId === result.selectedQuestionId);
        setCurrentQuestion(nextQuestion || remainingQuestions[0]);
      }
      setAnswerState('unanswered');
      setSelectedAnswer(null);
    });
  };

  const handleSubmit = () => {
    if (!currentQuestion || !selectedAnswer) return;

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    setAnswerState(isCorrect ? 'correct' : 'incorrect');

    const newHistoryItem: UserHistoryItem = {
      questionId: currentQuestion.questionId,
      correct: isCorrect,
      difficulty: currentQuestion.difficulty,
    };

    // This will trigger the useEffect for the next question after a delay
    setTimeout(() => {
      setUserHistory(prev => [...prev, newHistoryItem]);
      setRemainingQuestions(prev => prev.filter(q => q.questionId !== currentQuestion.questionId));
    }, 2000);
  };
  
  if (isPending && !currentQuestion) {
    return <Loader2 className="h-12 w-12 animate-spin text-primary" />;
  }
  
  if (isSessionComplete) {
      return (
          <Card className="w-full max-w-2xl text-center">
              <CardHeader>
                  <CardTitle className="text-3xl">{t('learn.session_complete')}</CardTitle>
              </CardHeader>
              <CardContent>
                  <p>You've completed all questions for {course.title}. Great job!</p>
              </CardContent>
              <CardFooter>
                  <Button asChild className="w-full">
                      <Link href={`/courses/${course.id}`}>{t('learn.back_to_course')}</Link>
                  </Button>
              </CardFooter>
          </Card>
      )
  }

  if (!currentQuestion) {
    return <p>No more questions available.</p>;
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <Progress value={progress} className="w-full mb-4" />
        <CardTitle className="text-2xl font-headline text-center">{currentQuestion.text}</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={selectedAnswer ?? ''}
          onValueChange={setSelectedAnswer}
          disabled={answerState !== 'unanswered'}
        >
          {currentQuestion.options.map((option) => {
            const isCorrect = option === currentQuestion.correctAnswer;
            const isSelected = option === selectedAnswer;
            const isRevealed = answerState !== 'unanswered';

            return (
              <Label
                key={option}
                className={cn(
                  "flex items-center space-x-3 p-4 rounded-lg border transition-all",
                  "cursor-pointer hover:bg-secondary",
                  isSelected && "border-primary",
                  isRevealed && isCorrect && "bg-green-100 border-green-400 text-green-800",
                  isRevealed && isSelected && !isCorrect && "bg-red-100 border-red-400 text-red-800",
                )}
              >
                <RadioGroupItem value={option} />
                <span>{option}</span>
              </Label>
            );
          })}
        </RadioGroup>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button
          onClick={handleSubmit}
          className="w-full"
          disabled={!selectedAnswer || answerState !== 'unanswered'}
        >
          {t('learn.submit')}
        </Button>
        {answerState !== 'unanswered' && (
          <div className={cn(
              "w-full p-4 rounded-lg flex items-center gap-2",
              answerState === 'correct' ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          )}>
            {answerState === 'correct' ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}
            <p className="font-semibold">
              {answerState === 'correct' ? t('learn.correct') : `${t('learn.incorrect')} ${currentQuestion.correctAnswer}`}
            </p>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
