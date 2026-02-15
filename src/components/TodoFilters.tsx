import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";

interface TodoFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  filter: "all" | "complete" | "incomplete";
  onFilterChange: (value: "all" | "complete" | "incomplete") => void;
}

export function TodoFilters({ search, onSearchChange, filter, onFilterChange }: TodoFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-xs">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input
          type="search"
          placeholder="Search todos..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
          aria-label="Search todos by title"
        />
      </div>

      <Tabs value={filter} onValueChange={(v) => onFilterChange(v as "all" | "complete" | "incomplete")}>
        <TabsList aria-label="Filter todos by status">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="complete">Complete</TabsTrigger>
          <TabsTrigger value="incomplete">Incomplete</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
