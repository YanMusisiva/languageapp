import { notFound } from "next/navigation";
import { courses, questions } from "@/lib/data";
import LearningSession from "@/components/learning-session";

type LearnPageProps = {
  params: {
    id: string;
  };
};

export default function LearnPage({ params }: LearnPageProps) {
  const course = courses.find((c) => c.id === params.id);
  
  if (!course) {
    notFound();
  }

  const courseQuestions = questions.filter(q => q.courseId === course.id);

  if (courseQuestions.length === 0) {
    // Or render a "coming soon" message
    notFound();
  }

  return (
    <div className="flex-grow flex flex-col items-center justify-center p-4 bg-secondary/30">
        <LearningSession course={course} availableQuestions={courseQuestions} />
    </div>
  );
}
