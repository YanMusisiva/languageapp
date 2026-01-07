import Link from 'next/link';
import { Button } from '@/components/ui/button';
import CourseGrid from '@/components/course-grid';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-students');

  return (
    <div className="flex flex-col">
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-secondary/50">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            {heroImage && (
              <Image
                alt="Hero"
                src={heroImage.imageUrl}
                width={600}
                height={400}
                data-ai-hint={heroImage.imageHint}
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            )}
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                  Unlock Your Global Potential with Langzona
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Master new languages with our adaptive learning platform. Personalized lessons, real-world conversations, and expert teachers.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="#courses">
                    Explore Courses
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="courses" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Explore Our Courses</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                From beginner basics to advanced fluency, find the perfect course to match your learning goals and level.
              </p>
            </div>
          </div>
          <div className="mx-auto py-12">
            <CourseGrid />
          </div>
        </div>
      </section>
    </div>
  );
}
