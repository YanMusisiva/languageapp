import { courses } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export default function RecommendedCourses() {
  const recommended = courses.slice(0, 3);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recommended For You</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommended.map((course) => (
            <Link href={`/courses/${course.id}`} key={course.id} className="block group">
              <div className="flex items-center gap-4 p-2 rounded-lg transition-colors hover:bg-secondary">
                <Image
                  src={course.image.imageUrl}
                  alt={course.title}
                  width={120}
                  height={80}
                  data-ai-hint={course.image.imageHint}
                  className="rounded-md object-cover aspect-video"
                />
                <div className="flex-1">
                  <h4 className="font-semibold group-hover:text-primary">{course.title}</h4>
                  <p className="text-sm text-muted-foreground">{course.language}</p>
                </div>
                <Badge variant="outline">{course.cefr}</Badge>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
