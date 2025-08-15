import { ArrowLeft, Save, Check } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { JournalEntry } from "@shared/schema";

export default function Journal() {
  const [content, setContent] = useState("");
  const [isPrivate, setIsPrivate] = useState(true);
  const [mood, setMood] = useState("😊");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const prompts = [
    {
      title: "Gratitude",
      question: "What are you grateful for today?",
      color: "bg-matcha/10 border-matcha/20 text-matcha hover:bg-matcha/20"
    },
    {
      title: "Emotions", 
      question: "How are you feeling right now?",
      color: "bg-lavender/10 border-lavender/20 text-lavender hover:bg-lavender/20"
    },
    {
      title: "Growth",
      question: "What did you learn about yourself?",
      color: "bg-powder-blue/10 border-powder-blue/20 text-powder-blue hover:bg-powder-blue/20"
    }
  ];

  const moodOptions = [
    { value: "😊", label: "😊 Happy" },
    { value: "😌", label: "😌 Calm" },
    { value: "🤔", label: "🤔 Reflective" },
    { value: "😔", label: "😔 Sad" },
    { value: "😰", label: "😰 Anxious" },
    { value: "😴", label: "😴 Tired" }
  ];

  // Fetch recent entries
  const { data: entries, isLoading } = useQuery<JournalEntry[]>({
    queryKey: ["/api/journal"],
  });

  // Save entry mutation
  const saveEntryMutation = useMutation({
    mutationFn: async (data: { content: string; mood: string; isPrivate: boolean }) => {
      const response = await apiRequest("POST", "/api/journal", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Entry saved!",
        description: "Your journal entry has been saved successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/journal"] });
      setContent("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save journal entry. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handlePromptClick = (question: string) => {
    if (content.trim() === "") {
      setContent(question + "\n\n");
    }
  };

  const handleSaveDraft = () => {
    if (content.trim()) {
      // Save to localStorage as draft
      localStorage.setItem("journal-draft", JSON.stringify({
        content,
        mood,
        isPrivate,
        timestamp: new Date().toISOString()
      }));
      toast({
        title: "Draft saved",
        description: "Your draft has been saved locally.",
      });
    }
  };

  const handleCompleteEntry = () => {
    if (content.trim()) {
      saveEntryMutation.mutate({ content, mood, isPrivate });
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8" data-testid="journal-page">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-medium text-charcoal">Mindful Journal</h3>
            <Link href="/">
              <Button variant="ghost" className="text-charcoal hover:text-matcha" data-testid="button-back">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </Link>
          </div>
          
          {/* Journal Prompts */}
          <div className="mb-6">
            <h4 className="font-medium text-charcoal mb-3">Today's Reflection Prompts</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {prompts.map((prompt, index) => (
                <button
                  key={index}
                  className={`p-4 border rounded-lg text-left transition-colors ${prompt.color}`}
                  onClick={() => handlePromptClick(prompt.question)}
                  data-testid={`button-prompt-${prompt.title.toLowerCase()}`}
                >
                  <div className="text-sm font-medium mb-1">{prompt.title}</div>
                  <div className="text-xs opacity-70">{prompt.question}</div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Writing Area */}
          <div className="mb-6">
            <label className="block text-charcoal font-medium mb-2">Your Thoughts</label>
            <Textarea
              placeholder="Begin writing your thoughts here... Take your time and let your feelings flow naturally."
              className="w-full h-64 resize-none"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              data-testid="textarea-journal-content"
            />
          </div>
          
          {/* Entry Options */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="private"
                  checked={isPrivate}
                  onCheckedChange={(checked) => setIsPrivate(checked === true)}
                  data-testid="checkbox-private"
                />
                <label htmlFor="private" className="text-sm text-charcoal/70">
                  Keep this entry private
                </label>
              </div>
              
              <Select value={mood} onValueChange={setMood}>
                <SelectTrigger className="w-[140px]" data-testid="select-mood">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {moodOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex space-x-3">
              <Button
                variant="secondary"
                onClick={handleSaveDraft}
                data-testid="button-save-draft"
              >
                <Save className="mr-2 h-4 w-4" />
                Save Draft
              </Button>
              <Button
                onClick={handleCompleteEntry}
                disabled={!content.trim() || saveEntryMutation.isPending}
                className="bg-matcha text-white hover:bg-matcha/90"
                data-testid="button-complete-entry"
              >
                <Check className="mr-2 h-4 w-4" />
                {saveEntryMutation.isPending ? "Saving..." : "Complete Entry"}
              </Button>
            </div>
          </div>
          
          {/* Recent Entries */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h4 className="font-medium text-charcoal mb-4">Recent Entries</h4>
            {isLoading ? (
              <div className="space-y-3">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-20 bg-gray-200 rounded-lg"></div>
                  </div>
                ))}
              </div>
            ) : entries && entries.length > 0 ? (
              <div className="space-y-3">
                {entries.slice(0, 3).map((entry) => (
                  <Card key={entry.id} className="bg-gray-50">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-medium text-charcoal">
                          {new Date(entry.createdAt!).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                        <span className="text-xs text-charcoal/60">{entry.mood}</span>
                      </div>
                      <p className="text-sm text-charcoal/70 line-clamp-2">
                        {entry.content.substring(0, 150)}...
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-charcoal/60 text-center py-4">
                No entries yet. Start writing your first journal entry!
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
