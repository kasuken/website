import type { APIRoute } from 'astro';
import { conferencePath, sessions } from '../../data/dotnetconf';

export const prerender = false;

export const GET: APIRoute = ({ params, url, redirect }) => {
  const slug = (params.path ?? '').replace(/(?:^|\/)index\.html$/, '');
  if (slug && !sessions.some((session) => session.slug === slug)) {
    return new Response(null, { status: 404 });
  }
  return redirect(`${conferencePath}${slug ? `/${slug}` : ''}${url.search}`, 308);
};
