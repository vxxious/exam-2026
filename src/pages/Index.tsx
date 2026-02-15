import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchTodos } from "@/lib/api";
import { TodoCard } from "@/components/TodoCard";
import { TodoFilters } from "@/components/TodoFilters";
import { TodoListSkeleton } from "@/components/TodoListSkeleton";
import { CreateTodoDialog } from "@/components/CreateTodoDialog";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Plus, ListChecks } from "lucide-react";

const ITEMS_PER_PAGE = 10;

const Index = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "complete" | "incomplete">("all");
  const [createOpen, setCreateOpen] = useState(false);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["todos", page],
    queryFn: () => fetchTodos(page, ITEMS_PER_PAGE),
  });

  const filteredTodos = useMemo(() => {
    if (!data?.data) return [];
    let todos = data.data;

    if (search.trim()) {
      const q = search.toLowerCase();
      todos = todos.filter((t) => t.name.toLowerCase().includes(q));
    }

    if (filter === "complete") todos = todos.filter((t) => t.status === "DONE");
    if (filter === "incomplete") todos = todos.filter((t) => t.status !== "DONE");

    return todos;
  }, [data, search, filter]);

  const totalPages = data?.meta?.totalPages ?? 1;

  return (
    <section aria-labelledby="todo-list-heading">
      <div className="mb-6 flex items-center justify-between">
        <h1 id="todo-list-heading" className="text-2xl font-bold text-foreground">
          My Todos
        </h1>
        <Button onClick={() => setCreateOpen(true)} size="sm">
          <Plus className="mr-1 h-4 w-4" aria-hidden="true" />
          Add Todo
        </Button>
      </div>

      <div className="mb-4">
        <TodoFilters
          search={search}
          onSearchChange={setSearch}
          filter={filter}
          onFilterChange={setFilter}
        />
      </div>

      {isLoading ? (
        <TodoListSkeleton />
      ) : isError ? (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-6 text-center" role="alert">
          <p className="text-destructive">{(error as Error).message || "Failed to load todos"}</p>
        </div>
      ) : filteredTodos.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
          <ListChecks className="mb-3 h-12 w-12" aria-hidden="true" />
          <p className="text-lg font-medium">No todos found</p>
          <p className="text-sm">
            {search || filter !== "all" ? "Try adjusting your filters" : "Create your first todo to get started"}
          </p>
        </div>
      ) : (
        <div className="space-y-2" role="list" aria-label="Todo items">
          {filteredTodos.map((todo) => (
            <div key={todo.id} role="listitem">
              <TodoCard todo={todo} />
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav className="mt-6" aria-label="Pagination">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  aria-disabled={page <= 1}
                  className={page <= 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                const start = Math.max(1, Math.min(page - 2, totalPages - 4));
                const pageNum = start + i;
                if (pageNum > totalPages) return null;
                return (
                  <PaginationItem key={pageNum}>
                    <PaginationLink
                      onClick={() => setPage(pageNum)}
                      isActive={pageNum === page}
                      className="cursor-pointer"
                    >
                      {pageNum}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}
              <PaginationItem>
                <PaginationNext
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  aria-disabled={page >= totalPages}
                  className={page >= totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </nav>
      )}

      <CreateTodoDialog open={createOpen} onOpenChange={setCreateOpen} />
    </section>
  );
};

export default Index;
