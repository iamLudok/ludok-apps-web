// Los artículos, en el orden en que salen en el blog. Para añadir uno, un fichero como los demás y
// una línea aquí: sale solo en el blog, en el sitemap y en la página de su app.
import been from './ludok-been-vs-been';
import tricount from './ludok-count-vs-tricount';
import aniList from './ludok-time-vs-anilist';
import goodreads from './ludok-time-vs-goodreads';
import letterboxd from './ludok-time-vs-letterboxd';
import tvTime from './ludok-time-vs-tv-time';
import googleWallet from './ludok-wallet-vs-google-wallet';
import type { Post } from './types';

export type { Post } from './types';

export const posts: Post[] = [tvTime, letterboxd, goodreads, aniList, been, googleWallet, tricount];

export function postsForApp(app: string): Post[] {
  return posts.filter((post) => post.app === app);
}
