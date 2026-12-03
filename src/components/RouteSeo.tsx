import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  applySeo,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  type SeoConfig,
} from '../utils/seo';

const ROUTE_SEO: Record<string, SeoConfig> = {
  '/': {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    canonicalPath: '/',
  },
  '/experience': {
    title: 'Work Experience | George Gittins',
    description:
      'Career timeline and work experience of George Gittins across data science consulting, systems engineering, startups, and operations.',
    canonicalPath: '/experience',
  },
  '/education': {
    title: 'Education | George Gittins',
    description:
      'Academic background of George Gittins, including MSc Complex Systems Engineering and Management at TU Delft and BSc Industrial Engineering at University of Groningen.',
    canonicalPath: '/education',
  },
  '/projects': {
    title: 'Projects & Research | George Gittins',
    description:
      'Selected engineering projects, open-source work, MSc thesis research, and community initiatives by George Gittins.',
    canonicalPath: '/projects',
  },
  '/playground': {
    title: 'Project Playground | George Gittins',
    description:
      'Interactive simulations, systems graphs, and playful technical experiments built by George Gittins.',
    canonicalPath: '/playground',
  },
};

const RouteSeo: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

    // Blog and blog post pages manage their own detailed metadata & JSON-LD
    if (normalizedPath === '/blog' || normalizedPath.startsWith('/blog/')) {
      return;
    }

    const config = ROUTE_SEO[normalizedPath];
    if (config) {
      applySeo(config);
    } else {
      applySeo({
        title: 'Page Not Found | George Gittins',
        description: 'The requested page could not be found on georgegittins.com.',
        noindex: true,
      });
    }
  }, [pathname]);

  return null;
};

export default RouteSeo;
