import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NotFound: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-20 text-center">
      <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-brand uppercase">
        <Compass className="size-4" />
        404 — Page Not Found
      </div>
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        This page doesn&apos;t exist
      </h1>
      <p className="max-w-md text-base text-muted-foreground">
        The link you followed may be outdated or moved. Explore the current sections below.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Button asChild>
          <Link to="/">
            <ArrowLeft className="mr-2 size-4" />
            Back to Home
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/experience">Experience</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/projects">Projects</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/blog">Blog</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
