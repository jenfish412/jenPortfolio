import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  const currentBio = `Jennifer Fish is a dedicated software developer with a knack for creating elegant and intuitive solutions. She graduated magna cum laude from Vanderbilt University with a B.S. in Computer Science and Applied Mathematics in May 2023. She has a broad range of technical expertise, but has honed her skills in Full-Stack development, Cloud Architecture, UI Engineering, and Machine Learning. 
                      Jennifer thrives in collaborative environments and is passionate about building products that not only meet technical requirements but also provide a seamless user experience. When she's not coding, you can find her exploring new hiking  and running trails, skiing black diamonds, playing piano, and practicing yoga.`;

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
            {currentBio.split("\n\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
