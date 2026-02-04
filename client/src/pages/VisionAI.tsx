import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAnalyzeVision } from "@/hooks/use-inquiries";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ImageUpload } from "@/components/ImageUpload";
import { Eye, Loader2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

const formSchema = z.object({
  image: z.string().min(1, "An image is required for Vision AI analysis."),
  symptoms: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function VisionAI() {
  const { mutate: analyze, isPending } = useAnalyzeVision();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { image: "", symptoms: "" }
  });

  const onSubmit = (data: FormValues) => {
    analyze(data);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-2xl bg-purple-100 text-purple-600 dark:bg-purple-900/20">
            <Eye className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-display">Vision AI</h1>
            <p className="text-muted-foreground">Upload an image of a visible symptom for visual analysis.</p>
          </div>
        </div>

        <Card className="border-border/50 shadow-lg">
          <CardHeader>
            <CardTitle>Upload Image & Details</CardTitle>
            <CardDescription>
              Clear, well-lit photos work best. You can optionally add a description.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              {/* Image Upload Section */}
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Symptom Image
                </label>
                <div className="bg-background rounded-xl">
                  <ImageUpload 
                    onImageSelected={(base64) => form.setValue("image", base64)} 
                    disabled={isPending}
                  />
                </div>
                {form.formState.errors.image && (
                  <p className="text-sm text-destructive font-medium flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {form.formState.errors.image.message}
                  </p>
                )}
              </div>

              {/* Optional Description */}
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Additional Details (Optional)
                </label>
                <Textarea
                  {...form.register("symptoms")}
                  placeholder="Any extra context? e.g., It itches, it appeared yesterday..."
                  className="min-h-[100px] resize-none rounded-xl border-2 focus:ring-4 focus:ring-primary/10"
                />
              </div>

              <div className="flex justify-end">
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full md:w-auto px-8 rounded-full font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30"
                  disabled={isPending}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing Image...
                    </>
                  ) : (
                    "Start Vision Analysis"
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Guidance */}
        <div className="mt-8 p-6 bg-purple-50/50 dark:bg-purple-900/10 rounded-2xl border border-purple-100 dark:border-purple-900/20 text-center">
          <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">For Best Results</h4>
          <p className="text-sm text-purple-700 dark:text-purple-400">
            Ensure the affected area is in focus and well-lit. Avoid blurry images or extreme close-ups without context.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
