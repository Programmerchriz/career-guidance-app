import { Bookmark, BookmarkCheck, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

interface SavedCareerButtonProps {
  isSaved: boolean;
  isLoading: boolean;
  careerTitle: string;
  onClick: () => void;
}

export default function SavedCareerButton({
  isSaved,
  isLoading,
  careerTitle,
  onClick,
}: SavedCareerButtonProps) {
  return (
    <Button
      type="button"
      variant={isSaved ? "secondary" : "outline"}
      size="sm"
      disabled={isLoading}
      onClick={onClick}
      aria-pressed={isSaved}
      aria-label={
        isSaved
          ? `Remove ${careerTitle} from saved careers`
          : `Save ${careerTitle}`
      }
    >
      {isLoading ? (
        <LoaderCircle className="animate-spin" data-icon="inline-start" />
      ) : isSaved ? (
        <BookmarkCheck data-icon="inline-start" />
      ) : (
        <Bookmark data-icon="inline-start" />
      )}

      {isSaved ? "Saved" : "Save"}
    </Button>
  );
}
