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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState, type ChangeEvent, useEffect } from 'react';
import Image from 'next/image';
import type { Movie } from '@/types'; 

// Zod schema for form validation. `movieFile` is optional and can be a File object or undefined.
const adminFormSchema = z.object({
  title: z.string().min(2, { message: 'Title must be at least 2 characters.' }),
  description: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
  thumbnailUrl: z.string().min(1, { message: 'Thumbnail image data or URL is required.' }),
  rating: z.coerce.number().min(0).max(10).default(0),
  year: z.coerce.number().min(1900).max(new Date().getFullYear() + 5).default(new Date().getFullYear()),
  duration: z.string().optional(),
  type: z.enum(['Movie', 'Show']).default('Movie'),
  categories: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: 'You have to select at least one category.',
  }),
  isFeatured: z.boolean().default(false).optional(),
  movieFile: z.custom<File>((val) => val === undefined || val instanceof File, "Please upload a valid movie file or leave empty.").optional(),
  creator: z.string().optional(),
  videoId: z.string().optional(),
  trailerId: z.string().optional(),
});

export type AdminFormValues = z.infer<typeof adminFormSchema>;

interface AdminFormProps {
  onFormSubmit: (data: any) => void;
  initialData?: Movie | null;
}

// Helper to extract YouTube video ID from various URL formats or an ID string.
function getYouTubeId(url: string | undefined): string | undefined {
  if (!url) return undefined;
  
  // Regex to capture video ID from various YouTube URL formats
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);

  if (match && match[2].length === 11) {
    return match[2];
  }

  // It might be just the ID itself (11 characters, no invalid chars)
  if (url.length === 11 && !/[^a-zA-Z0-9_-]/.test(url)) {
    return url;
  }
  
  // Return undefined if no valid ID is found, so it doesn't save a bad link
  return undefined;
}


export function AdminForm({ onFormSubmit, initialData = null }: AdminFormProps) {
  const form = useForm<AdminFormValues>({
    resolver: zodResolver(adminFormSchema),
    defaultValues: {
      title: '',
      description: '',
      thumbnailUrl: 'https://placehold.co/400x600.png',
      rating: 0,
      year: new Date().getFullYear(),
      duration: '',
      type: 'Movie',
      categories: [],
      isFeatured: false,
      movieFile: undefined,
      creator: '',
      videoId: '',
      trailerId: '',
    },
  });

  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(
    form.getValues('thumbnailUrl')
  );
  const [movieFileName, setMovieFileName] = useState<string | null>(null);
  
  const isEditing = !!initialData;

  useEffect(() => {
    if (isEditing && initialData) {
      const editableCategories = initialData.category ? initialData.category.filter(cat => cat !== "Top Rated" && cat !== "Coming Soon") : [];
      
      form.reset({
        ...initialData,
        categories: editableCategories,
        // movieFile is not included here because it cannot be "re-set" from an existing object
      });
      setThumbnailPreview(initialData.thumbnailUrl);
      setMovieFileName(initialData.movieFileName || null);
    } else {
      form.reset();
      setThumbnailPreview('https://placehold.co/400x600.png');
      setMovieFileName(null);
    }
  }, [initialData, form, isEditing]);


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
    const processedData = {
      ...data,
      videoId: getYouTubeId(data.videoId),
      trailerId: getYouTubeId(data.trailerId),
    };
    
    if (isEditing) {
      // For editing, we pass the processed form values.
      onFormSubmit(processedData);
    } else {
      // For adding, create a new movie object with the processed data.
      const newMovie: Movie = {
        ...processedData,
        id: Date.now().toString(), 
        movieFileName: data.movieFile?.name,
      };
      onFormSubmit(newMovie);
    }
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
        
        <div className="space-y-4 rounded-md border p-4">
            <h3 className="font-medium text-lg">Content by Link</h3>
            <p className="text-sm text-muted-foreground">
                The easiest way to add content. Paste a URL for the thumbnail and YouTube URLs or IDs for videos.
            </p>
            <FormField
                control={form.control}
                name="thumbnailUrl"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Thumbnail URL</FormLabel>
                    <FormControl>
                        <Input placeholder="https://.../image.png" {...field} onChange={(e) => {
                        field.onChange(e);
                        setThumbnailPreview(e.target.value);
                        }}/>
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
            {thumbnailPreview && (thumbnailPreview.startsWith('https://') || thumbnailPreview.startsWith('http://') || thumbnailPreview.startsWith('data:image')) && (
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
            <FormField
                control={form.control}
                name="videoId"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Main Video YouTube URL or ID (Optional)</FormLabel>
                    <FormControl>
                    <Input placeholder="e.g., https://youtu.be/dQw4w9WgXcQ" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="trailerId"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Trailer YouTube URL or ID (Optional)</FormLabel>
                    <FormControl>
                    <Input placeholder="e.g., https://youtu.be/dQw4w9WgXcQ" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
        </div>

        <div className="space-y-4 rounded-md border p-4">
            <h3 className="font-medium text-lg">Or Upload Files</h3>
            <p className="text-sm text-muted-foreground">
                Alternatively, upload files from your computer. Uploading a thumbnail will override the URL. Uploading a movie file is disabled on edit.
            </p>
            <FormItem>
            <FormLabel>Upload Thumbnail</FormLabel>
            <FormControl>
                <Input 
                type="file" 
                accept="image/*" 
                onChange={handleThumbnailChange} 
                className="file:text-sm file:font-medium file:text-primary-foreground"
                />
            </FormControl>
            </FormItem>
            <FormField
                control={form.control}
                name="movieFile"
                render={() => (
                <FormItem>
                    <FormLabel>Upload Movie File</FormLabel>
                    <FormControl>
                    <Input 
                        type="file" 
                        accept="video/*,.mkv" 
                        onChange={handleMovieFileChange}
                        className="file:text-sm file:font-medium file:text-primary-foreground"
                        disabled={isEditing}
                    />
                    </FormControl>
                    <FormDescription>
                    {isEditing ? `Cannot change file on edit. Current: ${movieFileName || "None"}` : (movieFileName ? `Selected: ${movieFileName}` : "No file selected.")}
                    </FormDescription>
                    <FormMessage />
                </FormItem>
                )}
            />
        </div>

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
                <Select onValueChange={field.onChange} value={field.value}>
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="duration"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Duration</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., 2h 15m or 3 Seasons" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="creator"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Creator</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Universal Pictures" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="categories"
          render={() => (
            <FormItem>
              <div className="mb-4">
                <FormLabel className="text-base">Categories</FormLabel>
                <FormDescription>Select one or more categories. "Top Rated" and "Coming Soon" are handled dynamically.</FormDescription>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {CATEGORIES.filter(cat => cat !== "Top Rated" && cat !== "Coming Soon").map((item) => (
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
          {isEditing ? 'Update Content' : 'Add Content'}
        </Button>
      </form>
    </Form>
  );
}
