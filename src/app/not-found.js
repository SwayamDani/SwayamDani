export default function NotFound() {
  return (
    <section className="shell py-16 lg:py-26">
      <h1 className="display text-[clamp(2.5rem,9vw,8rem)]">Page not found</h1>
      <p className="mt-10 max-w-[44ch] text-xl">There is nothing at this address. It may have moved.</p>
      <p className="mt-6">
        <a href="/" className="button button-solid">
          Go to the home page
        </a>
      </p>
    </section>
  )
}
