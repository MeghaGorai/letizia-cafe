import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const REVEAL_SELECTOR = '[data-scroll-reveal], [data-facility-reveal]';

export default function CustomerLayout() {
  const layoutRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const revealTargets = layoutRef.current?.querySelectorAll(REVEAL_SELECTOR);
    if (!revealTargets?.length) return undefined;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      revealTargets.forEach((target) => target.classList.add('is-revealed'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -12px 0px' }
    );

    const observeTarget = (target) => {
      if (target.classList.contains('is-revealed')) return;
      observer.observe(target);
    };

    revealTargets.forEach((target) => {
      target.classList.remove('is-revealed');
      observeTarget(target);
    });

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(REVEAL_SELECTOR)) observeTarget(node);
          node.querySelectorAll(REVEAL_SELECTOR).forEach(observeTarget);
        });
      });
    });
    mutationObserver.observe(layoutRef.current, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return (
    <div
      ref={layoutRef}
      className="customer-layout min-h-screen flex flex-col bg-[#FAF6F0] text-[#2C1E16]"
    >
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
