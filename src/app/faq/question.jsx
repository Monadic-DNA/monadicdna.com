'use client';

import { useEffect, useRef } from 'react';

export default function Question({ id, title, children }) {
  const ref = useRef(null);

  useEffect(() => {
    function reveal() {
      if (location.hash === '#' + id) {
        ref.current.open = true;
        ref.current.scrollIntoView();
      }
    }
    reveal();
    window.addEventListener('hashchange', reveal);
    return () => window.removeEventListener('hashchange', reveal);
  }, [id]);

  function updateLink(event) {
    const url = new URL(location.href);
    if (event.currentTarget.open) url.hash = id;
    else if (url.hash === '#' + id) url.hash = '';
    else return;
    history.replaceState(history.state, '', url);
  }

  return (
    <details
      id={id}
      ref={ref}
      onToggle={updateLink}
      className="group scroll-mt-24 rounded-xl border border-light-outline-variant bg-white px-5 md:px-6"
    >
      <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-title text-title-md list-none group-open:text-landing-accent">
        {title}
        <span aria-hidden="true" className="text-2xl leading-none group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="pb-5 text-base leading-7 text-light-on-surface-variant space-y-3 [&_a]:text-landing-accent [&_a]:underline [&_a]:underline-offset-4">
        {children}
      </div>
    </details>
  );
}
