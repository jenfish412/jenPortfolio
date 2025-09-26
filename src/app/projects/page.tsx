import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 'project-1',
    title: 'E-commerce Platform Revamp',
    description:
      'A complete overhaul of a legacy e-commerce site, moving to a modern headless architecture with Next.js on the frontend and a custom Node.js backend.',
    tags: ['Next.js', 'React', 'Node.js', 'GraphQL'],
    link: '#',
  },
  {
    id: 'project-2',
    title: 'Project Management Mobile App',
    description:
      'Designed and developed a cross-platform mobile app using React Native to help teams manage tasks and collaborate on the go.',
    tags: ['React Native', 'Firebase', 'UX/UI Design'],
    link: '#',
  },
  {
    id: 'project-3',
    title: 'Data Analytics Dashboard',
    description:
      'Built an interactive dashboard for visualizing complex business intelligence data, featuring real-time updates and customizable reports.',
    tags: ['React', 'D3.js', 'TypeScript', 'WebSockets'],
    link: '#',
  },
];

export default function ProjectsPage() {
  const projectImages = PlaceHolderImages.filter((p) =>
    projects.some((proj) => proj.id === p.id)
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold md:text-4xl">
          Projects
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          A selection of my recent work.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const image = projectImages.find((img) => img.id === project.id);
          return (
            <Card
              key={project.id}
              className="group flex flex-col overflow-hidden"
            >
              {image && (
                <div className="relative aspect-video">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle>
                  <Link
                    href={project.link}
                    target="_blank"
                    className="flex items-center justify-between hover:text-accent"
                  >
                    {project.title}
                    <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
