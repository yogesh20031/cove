export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-3 text-label text-error">
      {message}
    </p>
  )
}
