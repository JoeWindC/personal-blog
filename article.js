const posts = window.blogPosts || [];
const articleFooterYear = document.getElementById("article-footer-year");
const titleNode = document.getElementById("article-title");
const categoryNode = document.getElementById("article-category");
const dateNode = document.getElementById("article-date");
const summaryNode = document.getElementById("article-summary");
const readTimeNode = document.getElementById("article-read-time");
const slugNode = document.getElementById("article-slug");
const bodyNode = document.getElementById("article-body");

const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");
const post = posts.find((item) => item.slug === slug) || posts[0];

document.title = `${post.title} | Lin Notes`;
titleNode.textContent = post.title;
categoryNode.textContent = post.category;
dateNode.textContent = post.date;
summaryNode.textContent = post.summary;
readTimeNode.textContent = post.readTime;
slugNode.textContent = post.slug;

bodyNode.innerHTML = post.content
  .map((paragraph) => `<p>${paragraph}</p>`)
  .join("");

articleFooterYear.textContent = `Updated ${new Date().getFullYear()}`;
