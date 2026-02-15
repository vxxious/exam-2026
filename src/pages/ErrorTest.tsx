import { useState } from "react";
import { Button } from "@/components/ui/button";

function BuggyComponent() {
  throw new Error("This is a test error to demonstrate the Error Boundary component.");
  return null;
}

const ErrorTest = () => {
  const [showError, setShowError] = useState(false);

  return (
    <section className="mx-auto max-w-lg text-center">
      <h1 className="mb-4 text-2xl font-bold text-foreground">Error Boundary Test</h1>
      <p className="mb-6 text-muted-foreground">
        Click the button below to trigger a rendering error and see the Error Boundary in action.
      </p>
      <Button variant="destructive" onClick={() => setShowError(true)}>
        Trigger Error
      </Button>
      {showError && <BuggyComponent />}
    </section>
  );
};

export default ErrorTest;
