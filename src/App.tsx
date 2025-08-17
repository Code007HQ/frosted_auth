import { useState } from "react";
import { Button } from "./components/ui/button";
import { AuthDialog } from "./components/auth-dialog";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/40 via-background to-secondary/50 flex items-center justify-center p-4">
      <div className="text-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Frosted Glass Auth
          </h1>
          <p className="text-muted-foreground text-lg">
            Beautiful authentication with Frosted Glass
          </p>
        </div>

        <Button
          onClick={() => setIsOpen(true)}
          size={"lg"}
          className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all duration-200 transform hover:scale-105"
        >
          Open Auth Dialog
        </Button>
      </div>

      {/* Auth Dialog */}
      <AuthDialog isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </main>
  );
}
