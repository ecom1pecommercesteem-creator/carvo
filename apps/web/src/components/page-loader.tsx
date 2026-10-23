export function PageLoader() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
    >
      <div aria-hidden="true" className="page-loader-dots" />
    </div>
  )
}
