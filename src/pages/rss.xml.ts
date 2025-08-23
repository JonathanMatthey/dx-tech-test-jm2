import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { SITE_DESCRIPTION, SITE_TITLE } from "../consts";
import { frontmatter } from "../content/blog/blog-post.md";

export async function GET(context: APIContext) {
  // Since we only have one blog post, create a static RSS feed
  const posts = [
    {
      title: frontmatter.title,
      description: frontmatter.description,
      pubDate: frontmatter.pubDate,
      author: frontmatter.author,
      link: `/blog/`,
    },
  ];

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site!,
    items: posts,
  });
}
