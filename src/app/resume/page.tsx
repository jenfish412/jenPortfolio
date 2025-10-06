import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, Briefcase, GraduationCap, Star } from "lucide-react";
import Link from "next/link";

const workExperience = [
  {
    role: "Senior Associate Software Engineer",
    company: "Capital One",
    period: "2025 - Present",
    description:
      "Led the development of a new rules dashboard using React, Next.js, TypeScript, and AWS. Mentored junior developers and improved code quality through rigorous code reviews and pair programming sessions.",
  },
  {
    role: "Solutions Engineering Consultant",
    company: "Deloitte Consulting LLP",
    period: "2023 - 2025",
    description:
      "Designed and developed a full-stack enterprise Grants Management System for the State of Texas Health and Human Services Commission. Collaborated with client stakeholders and UX/UI designers to develop responsive and user-friendly interfaces and functionality that power the end-to-end grants lifecycle.",
  },
];

const education = [
  {
    degree: "B.S. in Computer Science and Applied Mathematics",
    institution: "Vanderbilt University",
    period: "2019 - 2023",
  },
];

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "HTML/CSS",
  "Python",
  "Tailwind CSS",
  "C++",
  "SQL",
  "NoSQL",
  "AWS",
  "Figma",
  "CI/CD",
  "Swift",
  "Git",
  "Agile Methodologies",
  "Salesforce",
  "LWC",
  "Apex",
  "Tableau",
];

export default function ResumePage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="font-headline text-3xl font-bold md:text-4xl">
            Resume
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            My professional experience, skills, and education.
          </p>
        </div>
        <Button asChild>
          <Link href="/jennifer_fish_cv.pdf" target="_blank" download>
            <Download className="mr-2 h-4 w-4" />
            Download CV
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-accent" />
            Work Experience
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {workExperience.map((job, index) => (
            <div key={index} className="space-y-1">
              <div className="flex flex-col justify-between sm:flex-row sm:items-center">
                <h3 className="text-lg font-semibold">{job.role}</h3>
                <p className="text-sm text-muted-foreground">{job.period}</p>
              </div>
              <p className="text-md text-muted-foreground">{job.company}</p>
              <p className="pt-1">{job.description}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-accent" />
              Education
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {education.map((edu, index) => (
              <div key={index}>
                <h3 className="text-lg font-semibold">{edu.degree}</h3>
                <p className="text-md text-muted-foreground">
                  {edu.institution}
                </p>
                <p className="text-sm text-muted-foreground">{edu.period}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-accent" />
              Skills
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <Badge key={index} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
