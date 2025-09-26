'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { refineAboutMeText } from '@/ai/flows/about-me-text-refinement';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Wand2, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const formSchema = z.object({
  aboutMeText: z.string().min(50, 'Please enter at least 50 characters.'),
});

type AboutMeEditorProps = {
  initialText: string;
};

export function AboutMeEditor({ initialText }: AboutMeEditorProps) {
  const [refinedText, setRefinedText] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      aboutMeText: initialText,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setRefinedText(null);
    try {
      const result = await refineAboutMeText(values);
      setRefinedText(result.refinedText);
    } catch (error) {
      console.error('Error refining text:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to refine the text. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="aboutMeText"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your "About Me" text</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us about yourself..."
                    rows={8}
                    className="resize-y"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Refine with AI
          </Button>
        </form>
      </Form>

      {isSubmitting && (
        <div className="flex items-center justify-center p-8">
          <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {refinedText && (
        <Card className="bg-secondary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Wand2 className="h-5 w-5 text-accent" />
              AI-Refined Version
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {refinedText.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
