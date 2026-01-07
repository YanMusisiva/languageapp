import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Course } from '@/lib/data';
import { teachers } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useLanguage } from '@/contexts/language-context';

type CourseCardProps = {
  course: Course;
};

export default function CourseCard({ course }: CourseCardProps) {
  const teacher = teachers.find((t) => t.id === course.teacherId);

  return (
    <Link href={`/courses/${course.id}`} className="group">
      <Card className="h-full flex flex-col transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative">
            <Image
              src={course.image.imageUrl}
              alt={course.title}
              width={600}
              height={400}
              data-ai-hint={course.image.imageHint}
              className="rounded-t-lg object-cover aspect-video"
            />
            <Badge className="absolute top-2 right-2" variant="secondary">{course.cefr}</Badge>
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-6">
          <CardTitle className="mb-2 text-xl font-headline group-hover:text-primary">{course.title}</CardTitle>
          <CardDescription>{course.description}</CardDescription>
        </CardContent>
        {teacher && (
          <CardFooter className="p-6 pt-0 flex items-center gap-3">
            <Avatar>
              <AvatarImage src={teacher.avatar.imageUrl} alt={teacher.name} />
              <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{teacher.name}</p>
              <p className="text-xs text-muted-foreground">{course.language} Teacher</p>
            </div>
          </CardFooter>
        )}
      </Card>
    </Link>
  );
}
