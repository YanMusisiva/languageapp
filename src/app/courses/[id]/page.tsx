import { notFound } from 'next/navigation';
import { courses, teachers } from '@/lib/data';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Download, GraduationCap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import TeacherVoicePreview from '@/components/teacher-voice-preview';
import StripeContact from '@/components/stripe-contact';
import OfflineButton from '@/components/offline-button';

type CoursePageProps = {
  params: {
    id: string;
  };
};

export default function CoursePage({ params }: CoursePageProps) {
  const course = courses.find((c) => c.id === params.id);

  if (!course) {
    notFound();
  }

  const teacher = teachers.find((t) => t.id === course.teacherId);

  return (
    <div className="container mx-auto max-w-5xl py-8 md:py-12">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {/* Course Header */}
          <div className="space-y-4">
            <Badge variant="secondary">{course.cefr}</Badge>
            <h1 className="text-4xl font-bold font-headline">{course.title}</h1>
            <p className="text-lg text-muted-foreground">{course.description}</p>
            {teacher && (
              <div className="flex items-center gap-3 pt-2">
                <Avatar>
                  <AvatarImage src={teacher.avatar.imageUrl} alt={teacher.name} />
                  <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">By {teacher.name}</p>
                  <p className="text-sm text-muted-foreground">{course.language} Teacher</p>
                </div>
              </div>
            )}
          </div>

          {/* Course Image */}
          <div className="relative">
            <Image
              src={course.image.imageUrl}
              alt={course.title}
              width={800}
              height={450}
              className="rounded-lg object-cover w-full aspect-video"
            />
          </div>

          {/* About Course */}
          <Card>
            <CardHeader>
              <CardTitle>About This Course</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{course.longDescription}</p>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="md:col-span-1 space-y-6">
          <Card className="overflow-hidden">
            <CardContent className="p-6 space-y-4">
              <Button asChild size="lg" className="w-full">
                <Link href={`/courses/${course.id}/learn`}>
                  <GraduationCap className="mr-2 h-5 w-5" />
                  Start Learning
                </Link>
              </Button>
              <OfflineButton courseId={course.id} />
            </CardContent>
          </Card>

          {teacher && (
            <Card>
              <CardHeader>
                <CardTitle>Meet Your Teacher</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={teacher.avatar.imageUrl} alt={teacher.name} />
                    <AvatarFallback>{teacher.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-semibold">{teacher.name}</h3>
                    <p className="text-muted-foreground">Native {course.language} Speaker</p>
                  </div>
                </div>
                <TeacherVoicePreview teacher={teacher} language={course.language} />
                <StripeContact />
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
