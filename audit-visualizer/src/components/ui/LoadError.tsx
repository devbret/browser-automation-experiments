export function LoadError({ message }: { message: string }) {
  return (
    <p className="rounded-lg bg-rose-50 px-3 py-6 text-center text-sm font-medium text-rose-600">
      Failed to load: {message}
    </p>
  );
}
