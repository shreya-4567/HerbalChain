'use client';

import { useEffect, useState } from 'react';
import { summarizeProvenance } from '@/ai/flows/summarize-provenance';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Sparkles } from 'lucide-react';

export function ProvenanceSummary({ batchId }: { batchId: string }) {
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getSummary() {
      try {
        setLoading(true);
        const result = await summarizeProvenance({ batchId });
        setSummary(result.summary);
      } catch (error) {
        console.error('Failed to get provenance summary:', error);
        setSummary('Could not generate a summary at this time.');
      } finally {
        setLoading(false);
      }
    }
    getSummary();
  }, [batchId]);

  return (
    <Card className="bg-primary/10 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <Sparkles />
          AI-Powered Summary
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ) : (
          <p className="text-foreground/90">{summary}</p>
        )}
      </CardContent>
    </Card>
  );
}
