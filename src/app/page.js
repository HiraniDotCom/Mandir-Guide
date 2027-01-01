import Link from "next/link";

const routes = [
  "Image01",
  "Image02",
  "Image03",
  "Image04",
  "Image05",
  "Image06",
  "Image07",
  "Image09",
  "Image10",
  "Image11",
  "Image12",
  "Image13",
  "Image14",
  "Image15",
  "Image18",
  "Image19",
  "Image20",
  "Image21",
  "Image22",
  "Image23",
  "Image24",
];

export default function page() {
  return (
    <main className="min-h-full p-5 sm:p-8">
      <h1 className="mb-8 text-center text-3xl font-semibold">
        ISSO Mandir Guide
      </h1>
      <nav
        aria-label="Available Image routes"
        className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
      >
        {routes.map((route) => (
          <Link
            key={route}
            href={`/${route}`}
            className="rounded-lg border border-gray-300 bg-white px-4 py-6 text-center text-lg font-medium text-purple-700 shadow-sm transition hover:border-purple-500 hover:bg-purple-50 hover:text-purple-900"
          >
            {route}
          </Link>
        ))}
      </nav>
    </main>
  );
}
