import Image from 'next/image';
import StatsGrid from '@/components/dashboard/stats-grid';
import ProgressChart from '@/components/dashboard/progress-chart';
import RecommendedCourses from '@/components/dashboard/recommended-courses';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function DashboardPage() {
  const welcomeImage = PlaceHolderImages.find(p => p.id === 'dashboard-welcome');

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row gap-8 items-center bg-secondary/50 rounded-lg p-8">
          <div className="flex-1 space-y-2">
            <h1 className="text-4xl font-bold font-headline">Welcome back!</h1>
            <p className="text-lg text-muted-foreground">
              Your journey to fluency continues. Keep up the great work!
            </p>
          </div>
          {welcomeImage && (
            <div className="w-full md:w-1/3">
              <Image
                src={welcomeImage.imageUrl}
                alt="Welcome"
                width={600}
                height={400}
                data-ai-hint={welcomeImage.imageHint}
                className="rounded-lg object-cover"
              />
            </div>
          )}
        </div>
        
        <StatsGrid />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ProgressChart />
          </div>
          <div className="lg:col-span-1">
            <RecommendedCourses />
          </div>
        </div>
      </div>
    </div>
  );
}
