function SkipLink() {
  function handleSkip(event) {
    const main = document.getElementById('main-content')

    if (!main) return

    event.preventDefault()

    main.focus({ preventScroll: true })
    main.scrollIntoView({
      behavior: 'instant',
      block: 'start',
    })
  }

  return (
    <a
      href="#main-content"
      onClick={handleSkip}
      className="fixed left-4 top-4 z-[100]
      -translate-y-[200%] rounded-xl
      bg-violet-700 px-6 py-3
      font-bold text-white
      focus:translate-y-0
      focus:outline-2
      focus:outline-offset-4
      focus:outline-violet-600"
    >
      Skip to main content
    </a>
  )
}

export default SkipLink