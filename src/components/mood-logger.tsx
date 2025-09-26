'use client';

import * as React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { getAiSuggestions } from '@/app/actions';
import { Badge } from '@/components/ui/badge';
import { Loader2, WandSparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  moodRating: z.array(z.number()).length(1),
  activities: z.string().min(5, {
    message: 'Please tell us a bit about your day.',
  }),
  stressBusterActivity: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const moodLabels: { [key: number]: string } = {
  1: 'Very Down', 2: 'Down', 3: 'A Bit Low', 4: 'Neutral-Low', 5: 'Neutral',
  6: 'Okay', 7: 'Good', 8: 'Very Good', 9: 'Great', 10: 'Excellent',
};

export function MoodLogger() {
  const [isPending, startTransition] = React.useTransition();
  const [suggestions, setSuggestions] = React.useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      moodRating: [7],
      activities: '',
    },
  });

  const moodRating = form.watch('moodRating')[0];
  const activities = form.watch('activities');

  React.useEffect(() => {
    const handler = setTimeout(() => {
      if (moodRating && activities.length > 10) {
        startTransition(async () => {
          const fetchedSuggestions = await getAiSuggestions({
            moodRating,
            recentActivities: activities,
          });
          setSuggestions(fetchedSuggestions);
        });
      }
    }, 1000);

    return () => clearTimeout(handler);
  }, [moodRating, activities]);

  function onSubmit(values: FormValues) {
    console.log('Form Submitted:', { ...values, moodRating: values.moodRating[0] });
    toast({
      title: 'Log Saved! ✨',
      description: "You've earned XP and coins for your entry.",
    });
    form.reset();
    setSuggestions([]);
  }

  return (
    <Card className="w-full shadow-md transition-shadow hover:shadow-lg">
      <CardHeader>
        <CardTitle>How are you feeling?</CardTitle>
        <CardDescription>Log your mood and activities to bloom.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-8">
            <FormField
              control={form.control}
              name="moodRating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg font-medium">Your Mood: <span className="text-primary font-bold">{moodLabels[field.value[0]]}</span></FormLabel>
                  <FormControl>
                    <Slider
                      min={1}
                      max={10}
                      step={1}
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="py-2"
                    />
                  </FormControl>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Low</span>
                    <span>High</span>
                  </div>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="activities"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg font-medium">Today's Activities</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Went for a walk, finished a project, talked with a friend..."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div>
              <FormLabel className="text-lg font-medium flex items-center gap-2 mb-4">
                <WandSparkles className="h-5 w-5 text-primary" />
                <span>AI Stress Buster Ideas</span>
              </FormLabel>
              <div className="flex flex-wrap gap-2">
                {isPending ? (
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating ideas...
                  </div>
                ) : suggestions.length > 0 ? (
                  suggestions.map((suggestion) => (
                    <Controller
                      key={suggestion}
                      name="stressBusterActivity"
                      control={form.control}
                      render={({ field }) => (
                        <Badge
                          variant={field.value === suggestion ? 'default' : 'secondary'}
                          onClick={() => field.onChange(suggestion)}
                          className="cursor-pointer transition-transform hover:scale-105"
                        >
                          {suggestion}
                        </Badge>
                      )}
                    />
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Type some activities to get personalized suggestions.
                  </p>
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" size="lg" className="w-full">
              Log My Day
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
