import { Link } from "react-router-dom";
import { format } from "date-fns";
import { CheckCircle2, Circle, ChevronRight } from "lucide-react";
import type { Todo } from "@/types/todo";
import { cn } from "@/lib/utils";

interface TodoCardProps {
  todo: Todo;
}

export function TodoCard({ todo }: TodoCardProps) {
  const isDone = todo.status === "DONE";

  return (
    <article className="group">
      <Link
        to={`/todos/${todo.id}`}
        className={cn(
          "flex items-center gap-4 rounded-lg border p-4 transition-colors",
          "hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          isDone && "opacity-75"
        )}
        aria-label={`${todo.name} - ${isDone ? "completed" : "incomplete"}`}
      >
        <div className="flex-shrink-0" aria-hidden="true">
          {isDone ? (
            <CheckCircle2 className="h-5 w-5 text-primary" />
          ) : (
            <Circle className="h-5 w-5 text-muted-foreground" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3
            className={cn(
              "font-medium text-foreground truncate",
              isDone && "line-through text-muted-foreground"
            )}
          >
            {todo.name}
          </h3>
          {todo.description && (
            <p className="mt-0.5 text-sm text-muted-foreground truncate">
              {todo.description}
            </p>
          )}
          <time
            className="mt-1 block text-xs text-muted-foreground"
            dateTime={todo.createdAt}
          >
            {format(new Date(todo.createdAt), "MMM d, yyyy")}
          </time>
        </div>

        <ChevronRight
          className="h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </Link>
    </article>
  );
}
