
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { CATEGORIES } from '@/data/mock-data';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState, type ChangeEvent } from 'react';
import Image from 'next/image';
import type { Movie } from '@/types'; // Import Movie type


const adminFormSchema = z.object({
  title: z.string().min(2, { message: 'Title must be at least 2 characters.' }),
  description: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
  thumbnailUrl: z.string().min(1, { message: 'Thumbnail image data is required.' }), // Storing as data URI
  rating: z.coerce.number().min(0).max(10),
  year: z.coerce.number().min(1900).max(new Date().getFullYear() + 5),
  duration: z.string().optional(),
  type: z.enum(['Movie', 'Show']),
  categories: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: 'You have to select at least one category.',
  }),
  isFeatured: z.boolean().default(false).optional(),
  movieFile: z.custom<File>((val) => val === undefined || val instanceof File, "Please upload a valid movie file or leave empty.").optional(),
});

export type AdminFormValues = z.infer<typeof adminFormSchema>;

interface AdminFormProps {
  onFormSubmit: (data: Movie) => void; // Changed to Movie type
}

export function AdminForm({ onFormSubmit }: AdminFormProps) {
  const { toast } = useToast();
  const form = useForm<AdminFormValues>({
    resolver: zodResolver(adminFormSchema),
    defaultValues: {
      title: '',
      description: '',
      thumbnailUrl: 'https://placehold.co/400x600.png', // Default placeholder
      rating: 0,
      year: new Date().getFullYear(),
      duration: '',
      type: 'Movie',
      categories: [],
      isFeatured: false,
      movieFile: undefined,
    },
  });

  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(
    form.getValues('thumbnailUrl')
  );
  const [movieFileName, setMovieFileName] = useState<string | null>(null);

  const handleThumbnailChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        form.setValue('thumbnailUrl', result, { shouldValidate: true });
        setThumbnailPreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMovieFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      form.setValue('movieFile', file, { shouldValidate: true });
      setMovieFileName(file.name);
    } else {
      form.setValue('movieFile', undefined);
      setMovieFileName(null);
    }
  };

  function onSubmit(data: AdminFormValues) {
    const newMovie: Movie = {
      id: Date.now().toString(), // Simple ID generation for prototype
      title: data.title,
      description: data.description,
      thumbnailUrl: data.thumbnailUrl, // This is already a data URI or placeholder
      rating: data.rating,
      year: data.year,
      duration: data.duration,
      type: data.type,
      category: data.categories,
      isFeatured: data.isFeatured,
      movieFileName: data.movieFile?.name,
      movieFileUrl: data.movieFile ? `simulated/local-path/${encodeURIComponent(data.movieFile.name)}` : undefined,
    };
    
    console.log('New movie/show data:', newMovie);
    onFormSubmit(newMovie); // Pass the constructed Movie object
    toast({
      title: "Content Submitted!",
      description: `${newMovie.title} has been added (simulated).`,
    });
    form.reset();
    setThumbnailPreview(form.formState.defaultValues?.thumbnailUrl || 'https://placehold.co/400x600.png');
    setMovieFileName(null);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-1">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Enter movie/show title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="Enter a brief description" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="thumbnailUrl" // This field now stores the data URI or placeholder
          render={({ field }) => ( // field.value is the data URI or placeholder string
            <FormItem>
              <FormLabel>Thumbnail Image</FormLabel>
              <FormControl>
                <Input 
                  type="file" 
                  accept="image/*" 
                  // value is managed by React Hook Form, onChange updates the data URI
                  onChange={handleThumbnailChange} 
                  className="file:text-sm file:font-medium file:text-foreground"
                />
              </FormControl>
              <FormDescription>
                Upload an image for the thumbnail. Current: {field.value && field.value.startsWith('data:image/') ? 'Uploaded image' : 'Placeholder or URL'}
              </FormDescription>
              {thumbnailPreview && (
                <div className="mt-2">
                  <Image 
                    src={thumbnailPreview} 
                    alt="Thumbnail preview" 
                    width={100} 
                    height={150} 
                    className="rounded-md object-cover border" 
                    data-ai-hint="thumbnail preview"
                  />
                </div>
              )}
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="movieFile"
          render={() => ( // field is not directly used here for value, onChange handles it
            <FormItem>
              <FormLabel>Movie File (Optional)</FormLabel>
              <FormControl>
                <Input 
                  type="file" 
                  accept="video/*,.mkv" 
                  onChange={handleMovieFileChange}
                  className="file:text-sm file:font-medium file:text-foreground"
                />
              </FormControl>
              <FormDescription>
                Upload the movie/show video file. {movieFileName ? `Selected: ${movieFileName}` : "No file selected."}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="rating"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Rating (0-10)</FormLabel>
                <FormControl>
                  <Input type="number" step="0.1" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="year"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Year</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
         <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Type</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select content type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Movie">Movie</SelectItem>
                    <SelectItem value="Show">Show</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        <FormField
          control={form.control}
          name="duration"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Duration (optional)</FormLabel>
              <FormControl>
                <Input placeholder="e.g., 2h 15m" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="categories"
          render={() => (
            <FormItem>
              <div className="mb-4">
                <FormLabel className="text-base">Categories</FormLabel>
                <FormDescription>Select one or more categories.</FormDescription>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {CATEGORIES.map((item) => (
                  <FormField
                    key={item}
                    control={form.control}
                    name="categories"
                    render={({ field }) => {
                      return (
                        <FormItem
                          key={item}
                          className="flex flex-row items-start space-x-3 space-y-0"
                        >
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(item)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...(field.value || []), item])
                                  : field.onChange(
                                      field.value?.filter(
                                        (value) => value !== item
                                      )
                                    );
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal text-sm">{item}</FormLabel>
                        </FormItem>
                      );
                    }}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="isFeatured"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4 shadow">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>
                  Feature this content?
                </FormLabel>
                <FormDescription>
                  Featured content may appear on the homepage.
                </FormDescription>
              </div>
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" variant="default">
          Add Content
        </Button>
      </form>
    </Form>
  );
}
