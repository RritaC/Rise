function Footer() {
  return (
    <footer className="mt-auto py-6 border-t" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
          By <span className="font-medium" style={{ color: 'var(--text-accent)' }}>Rrita Canolli</span>
        </p>
      </div>
    </footer>
  )
}

export default Footer

