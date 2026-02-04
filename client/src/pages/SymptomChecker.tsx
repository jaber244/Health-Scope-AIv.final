import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAnalyzeSymptom } from "@/hooks/use-inquiries";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Stethoscope, Loader2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

const formSchema = z.object({
  symptoms: z.string().min(10, "Please provide more details about your symptoms (at least 10 characters)."),
});

type FormValues = z.infer<typeof formSchema>;

export default function SymptomChecker() {
  const { mutate: analyze, isPending } = useAnalyzeSymptom();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { symptoms: "" }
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
          <div className="p-3 rounded-2xl bg-blue-100 text-primary dark:bg-blue-900/20">
            <Stethoscope className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-display">Symptom Checker</h1>
            <p className="text-muted-foreground">Describe how you're feeling to get an AI analysis.</p>
          </div>
        </div>

        <Card className="border-border/50 shadow-lg">
          <CardHeader>
            <CardTitle>Enter Symptoms</CardTitle>
            <CardDescription>
              Be as specific as possible. Include duration, severity, and any other relevant details.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Textarea
                  {...form.register("symptoms")}
                  placeholder="e.g., I have had a throbbing headache on the left side for 2 days, accompanied by nausea..."
                  className="min-h-[200px] resize-none text-base p-4 rounded-xl border-2 focus:ring-4 focus:ring-primary/10 transition-all"
                />
                {form.formState.errors.symptoms && (
                  <p className="text-sm text-destructive font-medium flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {form.formState.errors.symptoms.message}
                  </p>
                )}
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
                      Analyzing...
                    </>
                  ) : (
                    "Analyze Symptoms"
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Tips Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-6 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/20">
            <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Be Specific</h4>
            <p className="text-sm text-blue-700 dark:text-blue-400">Mention where it hurts, how long it's been happening, and if it comes and goes.</p>
          </div>
          <div className="p-6 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/20">
            <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Related Factors</h4>
            <p className="text-sm text-blue-700 dark:text-blue-400">Include details about recent travel, diet changes, or existing medical conditions.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
