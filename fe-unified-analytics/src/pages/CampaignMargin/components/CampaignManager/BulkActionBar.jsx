import { Plus } from "lucide-react";
import { Button } from "../../components/ui/button";

export function BulkActionBar({ selectedCount, onSetMargin }) {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-20">
      <div className="bg-card border border-border rounded-lg shadow-lg px-6 py-3 flex items-center space-x-4">
        <span className="text-sm font-medium text-foreground">
          {selectedCount} campaign{selectedCount !== 1 ? 's' : ''} selected
        </span>
        <Button 
          onClick={onSetMargin}
          className="bg-primary hover:bg-primary-hover text-primary-foreground"
          size="sm"
        >
          <Plus className="mr-2 h-4 w-4" />
          Set / Update Margin
        </Button>
      </div>
    </div>
  );
} 