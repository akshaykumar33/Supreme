import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-white text-black">
      <h1 className="text-3xl font-bold mb-4">404 - Page Not Found</h1>
      <p className="text-lg mb-8">This page does not exist.</p>
      <Link href="/" className="text-sky-600 underline">Back to Home</Link>
    </div>
  );
}
