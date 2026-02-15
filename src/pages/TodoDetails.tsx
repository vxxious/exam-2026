import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchTodo } from "@/lib/api";
import { format } from "date-fns";
import { ArrowLeft, Pencil, Trash2, CheckCircle2, Circle, Calendar, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { EditTodoDialog } from "@/components/EditTodoDialog";
import { DeleteTodoDialog } from "@/components/DeleteTodoDialog";

const TodoDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["todo", id],
    queryFn: () => fetchTodo(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-2xl" role="alert">
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-6 text-center">
          <p className="text-destructive">{(error as Error).message || "Failed to load todo"}</p>
          <Button variant="outline" className="mt-4" asChild>
            <Link to="/">Back to list</Link>
          </Button>
        </div>
      </div>
    );
  }

  const todo = data!;
  const isDone = todo.status === "DONE";

  return (
    <article className="mx-auto max-w-2xl">
      <nav className="mb-6">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/">
            <ArrowLeft className="mr-1 h-4 w-4" aria-hidden="true" />
            Back to list
          </Link>
        </Button>
      </nav>

      <div className="rounded-lg border bg-card p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            {isDone ? (
              <CheckCircle2 className="mt-1 h-6 w-6 flex-shrink-0 text-primary" aria-hidden="true" />
            ) : (
              <Circle className="mt-1 h-6 w-6 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
            )}
            <div>
              <h1 className="text-xl font-bold text-card-foreground">{todo.name}</h1>
              <Badge variant={isDone ? "default" : "secondary"} className="mt-1">
                {todo.status}
              </Badge>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setEditOpen(true)} aria-label="Edit todo">
              <Pencil className="mr-1 h-4 w-4" aria-hidden="true" />
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setDeleteOpen(true)}
              aria-label="Delete todo"
              className="text-destructive hover:bg-destructive hover:text-destructive-foreground"
            >
              <Trash2 className="mr-1 h-4 w-4" aria-hidden="true" />
              Delete
            </Button>
          </div>
        </div>

        {todo.description && (
          <div className="mb-4 flex items-start gap-2">
            <FileText className="mt-0.5 h-4 w-4 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
            <p className="text-foreground">{todo.description}</p>
          </div>
        )}

        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Created: {format(new Date(todo.createdAt), "MMMM d, yyyy 'at' h:mm a")}</span>
          </div>
          {todo.updatedAt && (
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Updated: {format(new Date(todo.updatedAt), "MMMM d, yyyy 'at' h:mm a")}</span>
            </div>
          )}
          {todo.id && (
            <p className="font-mono text-xs text-muted-foreground/60">ID: {todo.id}</p>
          )}
        </div>
      </div>

      <EditTodoDialog open={editOpen} onOpenChange={setEditOpen} todo={todo} />
      <DeleteTodoDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        todoId={todo.id}
        todoTitle={todo.name}
        onDeleted={() => navigate("/")}
      />
    </article>
  );
};

export default TodoDetails;
