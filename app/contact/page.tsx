export const metadata = {
  title: "Contact Us | Bricks Production",
};

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-semibold mb-4">Contact Us</h1>
      <p className="text-foreground/80 mb-6">
        Reach us on WhatsApp, call directly, or send a message below.
      </p>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-lg border border-black/[.06] dark:border-white/[.08] p-6 bg-background">
          <div className="font-medium mb-2">Quick Contacts</div>
          <p className="text-sm text-foreground/70">Phone: +91-9999999999</p>
          <p className="text-sm text-foreground/70">Email: info@bricksproduction.com</p>
          <a href="#" className="inline-flex mt-3 items-center h-10 px-4 rounded-md border border-foreground/20 hover:bg-foreground/5 text-sm font-medium">WhatsApp</a>
        </div>
        <form className="grid gap-3">
          <input className="h-11 px-3 rounded-md border border-foreground/20 bg-transparent" placeholder="Your Name" />
          <input className="h-11 px-3 rounded-md border border-foreground/20 bg-transparent" placeholder="Email or Phone" />
          <textarea className="min-h-[120px] px-3 py-2 rounded-md border border-foreground/20 bg-transparent" placeholder="Your Message" />
          <button className="h-11 px-5 rounded-md bg-foreground text-background text-sm font-medium w-max">Send</button>
        </form>
      </div>
    </div>
  );
}


