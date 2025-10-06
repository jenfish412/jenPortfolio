import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const heroImage = PlaceHolderImages.find(
    (p) => p.id === "jennifer-fish-portrait"
  );

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center md:py-12">
      <h1 className="font-headline text-4xl tracking-tight md:text-6xl">
        Jennifer Fish
      </h1>
      <div className="relative my-6 h-48 w-48 md:h-64 md:w-64">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            width={256}
            height={256}
            className="rounded-full border-4 border-card object-cover shadow-lg"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
      </div>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground md:text-xl pt-4">
        A passionate and creative full-stack developer building beautiful and
        intuitive web experiences.
      </p>
      <div className="mt-8 flex gap-4">
        <Button
          asChild
          size="lg"
          className="bg-accent text-accent-foreground hover:bg-accent/90"
        >
          <Link href="/projects">
            View My Work <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/resume">My Resume</Link>
        </Button>
      </div>
    </div>
  );
}
