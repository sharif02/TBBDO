import { Link } from "react-router";
import Drop from "../components/ui/Drop";

export default function NotFoundPage() {
  return (
    <section className="shell grid min-h-[60vh] place-items-center py-16 text-center">
      <div>
        <Drop className="mx-auto size-24 text-blood" />
        <h1 className="mt-4 text-4xl">এই পেজটি নেই</h1>
        <p className="mt-2 text-lg text-muted">লিংকটি ভুল হতে পারে, অথবা পেজটি সরানো হয়েছে।</p>
        <Link to="/" className="btn mt-6 bg-blood text-white hover:bg-blood-deep">
          হোমে ফিরে যান
        </Link>
      </div>
    </section>
  );
}
