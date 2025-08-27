import Link from 'next/link'
import Image from 'next/image'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col p-6">
      {/* Header biru */}
      <div className="flex h-20 shrink-0 items-end bg-blue-500 p-4 md:h-52">
        <h1 className="text-white text-2xl font-bold">🌐 Acme</h1>
      </div>

      {/* Konten utama */}
      <div className="mt-4 flex flex-col gap-4 md:flex-row">
        
        {/* Kolom kiri (teks) */}
        <div className="flex flex-col justify-center gap-6 rounded-lg border border-gray-200 bg-white p-6 shadow-sm md:w-2/5">
          <p className="text-gray-800 text-2xl leading-normal">
            <strong>Welcome to Acme.</strong> This is the example for the{' '}
            <a
              href="https://nextjs.org/learn/"
              className="text-blue-500 underline"
            >
              Next.js Learn Course
            </a>
            , brought to you by Vercel.
          </p>

          <Link
            href="/login"
            className="flex items-center gap-3 self-start rounded-lg bg-blue-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-400 md:text-base"
          >
            <span>Log in</span>
            <ArrowRightIcon className="w-5 md:w-6" />
          </Link>
        </div>

        {/* Kolom kanan (gambar hero) */}
        <div className="flex items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">
          <Image
            src="/hero-desktop.png"
            alt="App screenshot"
            width={1000}
            height={760}
            priority
            className="rounded-lg shadow-md"
          />
        </div>
      </div>
    </main>
  )
}
