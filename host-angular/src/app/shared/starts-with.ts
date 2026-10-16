import { UrlMatcher, UrlSegment } from '@angular/router';

export function startsWith(path: string): UrlMatcher {
  return (segments: UrlSegment[]) => {
    if (!segments.length || segments[0].path !== path) {
      return null;
    }
    return { consumed: segments };
  };
}
