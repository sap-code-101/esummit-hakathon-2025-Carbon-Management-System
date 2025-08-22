'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Bot, Send, Sparkles } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';

const promptSchema = z.object({
  prompt: z.string()
    .min(1, 'Please enter a prompt')
    .max(500, 'Prompt must be less than 500 characters'),
});

type PromptFormData = z.infer<typeof promptSchema>;

interface AIInsightCardProps {
  lat: number;
  lon: number;
  data: any;
}

export function AIInsightCard({ lat, lon, data }: AIInsightCardProps) {
  const [response, setResponse] = useState<string>('');
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PromptFormData>({
    resolver: zodResolver(promptSchema),
  });

  const aiMutation = useMutation({
    mutationFn: async (promptData: PromptFormData) => {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          lat,
          lon,
          airData: data,
          userPrompt: promptData.prompt,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get AI insights');
      }

      return response.json();
    },
    onSuccess: (data) => {
      setResponse(data.insight);
      reset();
    },
  });

  const onSubmit = (data: PromptFormData) => {
    aiMutation.mutate(data);
  };

  const samplePrompts = [
    "I'm a city planner, what should I focus on?",
    "How does this location compare to healthy air standards?",
    "What are the main pollution sources here?",
  ];

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-blue-200/50">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-blue-700">
          <Bot className="h-5 w-5" />
          <span>AI Environmental Insights</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Textarea
              {...register('prompt')}
              placeholder="Ask about environmental conditions, pollution sources, health impacts, or policy recommendations..."
              className="resize-none bg-white/50"
              rows={3}
            />
            {errors.prompt && (
              <p className="text-sm text-red-600 mt-1">{errors.prompt.message}</p>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {samplePrompts.map((prompt, index) => (
              <Button
                key={index}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  const textarea = document.querySelector('textarea');
                  if (textarea) textarea.value = prompt;
                }}
                className="text-xs bg-blue-50 border-blue-200 hover:bg-blue-100"
              >
                {prompt}
              </Button>
            ))}
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700"
            disabled={aiMutation.isPending}
          >
            {aiMutation.isPending ? (
              <>
                <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Get AI Insights
              </>
            )}
          </Button>
        </form>

        {response && (
          <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Bot className="h-4 w-4 text-blue-600" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-blue-900 mb-1">AI Analysis</p>
                <p className="text-sm text-blue-800 leading-relaxed">{response}</p>
              </div>
            </div>
          </div>
        )}

        {aiMutation.isError && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-800">
              Failed to get AI insights. Please try again.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}