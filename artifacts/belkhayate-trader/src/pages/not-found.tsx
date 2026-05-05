import { Link } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8 gap-4">
      <AlertCircle className="w-12 h-12 text-muted-foreground" />
      <div className="text-5xl font-mono font-bold text-muted-foreground">404</div>
      <p className="text-muted-foreground">This page does not exist.</p>
      <Link href="/live">
        <span className="text-primary hover:underline cursor-pointer text-sm">Return to Live Analysis</span>
      </Link>
    </div>
  );
}
