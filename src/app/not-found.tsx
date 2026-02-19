import Link from "next/link";
import { PackageX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <PackageX
        className="w-20 h-20 text-neutral-200 mb-6"
        aria-hidden="true"
      />
      <h1 className="text-4xl font-extrabold text-neutral-900 mb-3">404</h1>
      <h2 className="text-xl font-semibold text-neutral-700 mb-2">
        Page not found
      </h2>
      <p className="text-neutral-500 mb-8 max-w-md">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
      >
        Back to Home
      </Link>
    </div>
  );
}
