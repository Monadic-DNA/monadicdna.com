"use client"
import { socialLinks } from '@/lib/app-links';

import Link from "next/link";

function RedditLink() {
  return (
    <Link
      href={socialLinks.Reddit}
      target="_blank"
      rel="noopener noreferrer"
      className="p-2 bg-white rounded-full flex justify-center items-center hover:bg-gray-100 transition-colors"
    >
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="white" stroke="black" strokeWidth="1.6" aria-hidden="true">
        <path d="M12 10l2-7 5 1" fill="none" />
        <circle cx="20" cy="4" r="1.7" />
        <circle cx="3.5" cy="12" r="2.4" />
        <circle cx="20.5" cy="12" r="2.4" />
        <ellipse cx="12" cy="14.5" rx="9.1" ry="6.5" />
        <circle cx="8.5" cy="13.5" r="1" fill="black" />
        <circle cx="15.5" cy="13.5" r="1" fill="black" />
        <path d="M9 17q3 2.4 6 0" strokeLinecap="round" fill="none" />
      </svg>
      <span className="sr-only">Reddit</span>
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#0D0C0C] font-inter text-white py-12 px-4 md:px-12 ">
      <div className="max-w-7xl mx-auto">
        {/* Mobile Layout */}
        <div className="md:hidden">
          <Link href="/">
            <img
              src="/images/MonadicDNA-logo-dark-text.svg"
              alt="Monadic Health"
              className="h-5 md:h-[26px] mb-6 w-auto"
            />
          </Link>
          <div className="flex flex-col text-[16px] space-y-4">
            <Link href="https://blog.monadicdna.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300">
              Blog
            </Link>
            <Link href="/faq" className="text-white hover:text-gray-300">
              FAQ
            </Link>
            <Link href="/press" className="text-white hover:text-gray-300">
              Press
            </Link>
            <Link href="/guide" className="text-white hover:text-gray-300">
              Step-by-Step Guide
            </Link>
          </div>
          <div className="flex my-8 gap-4">
            <Link
              href={socialLinks.X}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white rounded-full flex justify-center items-center hover:bg-gray-100 transition-colors"
            >
              <svg
                className="w-5 h-5"
                width="25"
                height="25"
                viewBox="0 0 25 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="25" height="25" />
                <path
                  d="M14.5219 10.825L22.4328 1.5625H20.5578L13.6906 9.60469L8.20313 1.5625H1.875L10.1719 13.725L1.875 23.4375H3.75L11.0031 14.9438L16.7984 23.4375H23.1266L14.5219 10.825ZM11.9547 13.8313L11.1141 12.6203L4.425 2.98438H7.30469L12.7016 10.7609L13.5422 11.9719L20.5594 22.0812H17.6797L11.9547 13.8313Z"
                  fill="black"
                />
              </svg>
              <span className="sr-only">X</span>
            </Link>

            <Link
              href={socialLinks.Bluesky}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white rounded-full flex justify-center items-center hover:bg-gray-100 transition-colors"
            >
              <svg
                className="w-5 h-5"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="24" height="24" />
                <path
                  d="M12 11.3879C11.094 9.62686 8.628 6.34386 6.335 4.72586C4.138 3.17586 3.301 3.44286 2.752 3.69286C2.116 3.97786 2 4.95486 2 5.52786C2 6.10286 2.315 10.2369 2.52 10.9279C3.2 13.2079 5.614 13.9779 7.84 13.7309C4.58 14.2139 1.683 15.4009 5.48 19.6289C9.658 23.9539 11.206 18.7019 12 16.0389C12.794 18.7019 13.708 23.7649 18.444 19.6289C22 16.0389 19.421 14.2139 16.161 13.7309C18.386 13.9779 20.801 13.2079 21.48 10.9279C21.685 10.2379 22 6.10286 22 5.52886C22 4.95386 21.884 3.97886 21.248 3.69086C20.699 3.44286 19.862 3.17386 17.665 4.72386C15.372 6.34486 12.905 9.62786 12 11.3879Z"
                  fill="black"
                />
              </svg>
              <span className="sr-only">Bluesky</span>
            </Link>

            <Link
              href="mailto:hello@monadicdna.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white rounded-full flex justify-center items-center hover:bg-gray-100 transition-colors"
            >
              <svg
                className="w-5 h-5"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="24" height="24" />
                <path
                  d="M4 20C3.45 20 2.97933 19.8043 2.588 19.413C2.19667 19.0217 2.00067 18.5507 2 18V6C2 5.45 2.196 4.97933 2.588 4.588C2.98 4.19667 3.45067 4.00067 4 4H20C20.55 4 21.021 4.196 21.413 4.588C21.805 4.98 22.0007 5.45067 22 6V18C22 18.55 21.8043 19.021 21.413 19.413C21.0217 19.805 20.5507 20.0007 20 20H4ZM12 13L4 8V18H20V8L12 13ZM12 11L20 6H4L12 11ZM4 8V6V18V8Z"
                  fill="black"
                />
              </svg>
              <span className="sr-only">Mail</span>
            </Link>

            <RedditLink />

            <Link
              href={socialLinks.Discourse}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white rounded-full flex justify-center items-center hover:bg-gray-100 transition-colors"
            >
              <svg
                className="h-5 w-5"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.103 0C18.666 0 24 5.485 24 11.997c0 6.51-5.33 11.99-11.9 11.99L0 24V11.79C0 5.28 5.532 0 12.103 0zm.116 4.563c-2.593-.003-4.996 1.352-6.337 3.57-1.33 2.208-1.387 4.957-.148 7.22L4.4 19.61l4.794-1.074c2.745 1.225 5.965.676 8.136-1.39 2.17-2.054 2.86-5.228 1.73-7.997-1.11-2.758-3.77-4.564-6.84-4.585v-.001z"
                  fill="black"
                />
              </svg>
              <span className="sr-only">Discourse</span>
            </Link>
          </div>
          <p className="text-base">©{new Date().getFullYear()} <a href="https://recherche.tech/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400">Recherché Inc</a></p>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:block">
          <div className="flex justify-between items-start">
            {/* Left Section */}
            <div className="space-y-8">
              <Link href="/">
                <img
                  src="/images/MonadicDNA-logo-dark-text.svg"
                  alt="Monadic Health"
                  className="h-4 md:h-7 w-auto"
                />
              </Link>
              <div className="flex gap-4">
                <Link
                  target="_blank"
                  rel="noopener noreferrer"
                  href={socialLinks.X}
                  className="p-2 bg-white rounded-full flex justify-center items-center hover:bg-gray-100 transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    width="25"
                    height="25"
                    viewBox="0 0 25 25"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="25" height="25" />
                    <path
                      d="M14.5219 10.825L22.4328 1.5625H20.5578L13.6906 9.60469L8.20313 1.5625H1.875L10.1719 13.725L1.875 23.4375H3.75L11.0031 14.9438L16.7984 23.4375H23.1266L14.5219 10.825ZM11.9547 13.8313L11.1141 12.6203L4.425 2.98438H7.30469L12.7016 10.7609L13.5422 11.9719L20.5594 22.0812H17.6797L11.9547 13.8313Z"
                      fill="black"
                    />
                  </svg>
                  <span className="sr-only">X</span>
                </Link>
                <Link
                  target="_blank"
                  rel="noopener noreferrer"
                  href={socialLinks.Bluesky}
                  className="p-2 bg-white rounded-full flex justify-center items-center hover:bg-gray-100 transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="24" height="24" />
                    <path
                      d="M12 11.3879C11.094 9.62686 8.628 6.34386 6.335 4.72586C4.138 3.17586 3.301 3.44286 2.752 3.69286C2.116 3.97786 2 4.95486 2 5.52786C2 6.10286 2.315 10.2369 2.52 10.9279C3.2 13.2079 5.614 13.9779 7.84 13.7309C4.58 14.2139 1.683 15.4009 5.48 19.6289C9.658 23.9539 11.206 18.7019 12 16.0389C12.794 18.7019 13.708 23.7649 18.444 19.6289C22 16.0389 19.421 14.2139 16.161 13.7309C18.386 13.9779 20.801 13.2079 21.48 10.9279C21.685 10.2379 22 6.10286 22 5.52886C22 4.95386 21.884 3.97886 21.248 3.69086C20.699 3.44286 19.862 3.17386 17.665 4.72386C15.372 6.34486 12.905 9.62786 12 11.3879Z"
                      fill="black"
                    />
                  </svg>
                  <span className="sr-only">Bluesky</span>
                </Link>

                <Link
                  href="mailto:hello@monadicdna.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white rounded-full flex justify-center items-center hover:bg-gray-100 transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="24" height="24" />
                    <path
                      d="M4 20C3.45 20 2.97933 19.8043 2.588 19.413C2.19667 19.0217 2.00067 18.5507 2 18V6C2 5.45 2.196 4.97933 2.588 4.588C2.98 4.19667 3.45067 4.00067 4 4H20C20.55 4 21.021 4.196 21.413 4.588C21.805 4.98 22.0007 5.45067 22 6V18C22 18.55 21.8043 19.021 21.413 19.413C21.0217 19.805 20.5507 20.0007 20 20H4ZM12 13L4 8V18H20V8L12 13ZM12 11L20 6H4L12 11ZM4 8V6V18V8Z"
                      fill="black"
                    />
                  </svg>
                  <span className="sr-only">Mail</span>
                </Link>

                <RedditLink />

                <Link
                  href={socialLinks.Discourse}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white rounded-full flex justify-center items-center hover:bg-gray-100 transition-colors"
                >
                  <svg
                    className="h-5 w-5"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12.103 0C18.666 0 24 5.485 24 11.997c0 6.51-5.33 11.99-11.9 11.99L0 24V11.79C0 5.28 5.532 0 12.103 0zm.116 4.563c-2.593-.003-4.996 1.352-6.337 3.57-1.33 2.208-1.387 4.957-.148 7.22L4.4 19.61l4.794-1.074c2.745 1.225 5.965.676 8.136-1.39 2.17-2.054 2.86-5.228 1.73-7.997-1.11-2.758-3.77-4.564-6.84-4.585v-.001z"
                      fill="black"
                    />
                  </svg>
                  <span className="sr-only">Discourse</span>
                </Link>
              </div>
            </div>

            {/* Right Section */}
            <div className="grid grid-cols-2 gap-x-16 gap-y-4">
              <div className="space-y-4">
                <Link href="https://blog.monadicdna.com" target="_blank" rel="noopener noreferrer" className="block hover:text-gray-300">
                  Blog
                </Link>
                <Link href="/faq" className="block hover:text-gray-300">
                  FAQ
                </Link>
                <Link href="/press" className="block hover:text-gray-300">
                  Press
                </Link>
                <Link href="/guide" className="block hover:text-gray-300">
                  Step-by-Step Guide
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mt-8 pt-4 fon border-white/10 flex justify-start gap-x-6 items-center">
            <p className="text-base">© {new Date().getFullYear()} <a href="https://recherche.tech/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400">Recherché Inc</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
