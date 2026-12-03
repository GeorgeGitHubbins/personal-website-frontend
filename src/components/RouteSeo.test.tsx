import { describe, it, expect, beforeEach } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RouteSeo from './RouteSeo';

describe('RouteSeo', () => {
  beforeEach(() => {
    document.head.innerHTML =
      '<link rel="canonical" href="https://www.georgegittins.com/" />';
    document.title = '';
  });

  it.each([
    ['/', 'https://www.georgegittins.com/', 'George Gittins | Data Science Consultant & Systems Engineer'],
    ['/experience', 'https://www.georgegittins.com/experience', 'Work Experience | George Gittins'],
    ['/education', 'https://www.georgegittins.com/education', 'Education | George Gittins'],
    ['/projects', 'https://www.georgegittins.com/projects', 'Projects & Research | George Gittins'],
    ['/playground', 'https://www.georgegittins.com/playground', 'Project Playground | George Gittins'],
  ])('sets canonical and title for %s', (path, expectedCanonical, expectedTitle) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <RouteSeo />
      </MemoryRouter>
    );

    const canonical = document.head.querySelector('link[rel="canonical"]');
    expect(canonical?.getAttribute('href')).toBe(expectedCanonical);
    expect(document.title).toBe(expectedTitle);
    expect(document.head.querySelector('meta[name="robots"]')).toBeNull();
  });

  it('sets noindex and removes canonical for unknown routes', () => {
    render(
      <MemoryRouter initialEntries={['/nonexistent-legacy-page']}>
        <RouteSeo />
      </MemoryRouter>
    );

    const robots = document.head.querySelector('meta[name="robots"]');
    expect(robots?.getAttribute('content')).toBe('noindex, follow');
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
  });
});
