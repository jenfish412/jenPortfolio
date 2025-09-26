import { AboutMeEditor } from './about-me-editor';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function AboutPage() {
  const currentBio = `Jennifer Fish is a dedicated software developer with a knack for creating elegant and efficient solutions. With over 5 years of experience in the tech industry, she has honed her skills in full-stack development, with a particular focus on modern JavaScript frameworks like React and Next.js.
  
Jennifer thrives in collaborative environments and is passionate about building products that not only meet technical requirements but also provide a seamless and enjoyable user experience. When she's not coding, you can find her exploring new hiking trails, experimenting with new recipes, or contributing to open-source projects.`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold md:text-4xl">
          About Me
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          A little bit about my journey and passions.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Biography</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="max-w-none space-y-4 text-foreground">
            {currentBio.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI-Powered Bio Refinement</CardTitle>
          <CardDescription>
            Want to see how an AI would improve my bio? Use the tool below to
            get a refined version. This is a demonstration of integrating
            Generative AI into a web application.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AboutMeEditor initialText={currentBio} />
        </CardContent>
      </Card>
    </div>
  );
}
