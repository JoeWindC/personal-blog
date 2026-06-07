const posts = window.blogPosts || [];

const filters = ["All", ...new Set(posts.map((post) => post.category))];
const state = {
  activeFilter: "All",
  selectedTitle: posts[0].title,
};

const filterRoot = document.getElementById("filters");
const gridRoot = document.getElementById("post-grid");
const featuredTag = document.getElementById("featured-tag");
const featuredDate = document.getElementById("featured-date");
const featuredTitle = document.getElementById("featured-title");
const featuredSummary = document.getElementById("featured-summary");
const featuredReadTime = document.getElementById("featured-read-time");
const featuredLink = document.getElementById("featured-link");
const deskTitle = document.getElementById("desk-title");
const deskBody = document.getElementById("desk-body");
const deskCategory = document.getElementById("desk-category");
const deskTime = document.getElementById("desk-time");
const deskLink = document.getElementById("desk-link");
const footerYear = document.getElementById("footer-year");
const shuffleButton = document.getElementById("shuffle-post");

function getVisiblePosts() {
  if (state.activeFilter === "All") {
    return posts;
  }

  return posts.filter((post) => post.category === state.activeFilter);
}

function setFeatured(post) {
  featuredTag.textContent = post.category;
  featuredDate.textContent = post.date;
  featuredTitle.textContent = post.title;
  featuredSummary.textContent = post.summary;
  featuredReadTime.textContent = post.readTime;
  featuredLink.href = `article.html?slug=${encodeURIComponent(post.slug)}`;
}

function setDesk(post) {
  deskTitle.textContent = post.title;
  deskBody.textContent = post.summary;
  deskCategory.textContent = post.category;
  deskTime.textContent = post.readTime;
  deskLink.href = `article.html?slug=${encodeURIComponent(post.slug)}`;
}

function renderFilters() {
  filterRoot.innerHTML = "";

  filters.forEach((filter) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = filter;
    button.className = filter === state.activeFilter ? "active" : "";
    button.addEventListener("click", () => {
      state.activeFilter = filter;
      const visiblePosts = getVisiblePosts();
      state.selectedTitle = visiblePosts[0]?.title ?? posts[0].title;
      renderFilters();
      renderPosts();
      setFeatured(visiblePosts[0] ?? posts[0]);
      setDesk(visiblePosts[0] ?? posts[0]);
    });
    filterRoot.appendChild(button);
  });
}

function renderPosts() {
  gridRoot.innerHTML = "";

  const visiblePosts = getVisiblePosts();

  visiblePosts.forEach((post) => {
    const card = document.createElement("article");
    card.className = `post-card${post.title === state.selectedTitle ? " is-selected" : ""}`;
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="post-card-top">
        <span>${post.category}</span>
        <span>${post.date}</span>
      </div>
      <h3>${post.title}</h3>
      <p>${post.summary}</p>
      <div class="post-card-bottom">
        <span>${post.readTime}</span>
        <a href="article.html?slug=${encodeURIComponent(post.slug)}">Read article</a>
      </div>
    `;

    const activate = () => {
      state.selectedTitle = post.title;
      setDesk(post);
      renderPosts();
    };

    card.addEventListener("click", activate);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate();
      }
    });

    gridRoot.appendChild(card);
  });
}

shuffleButton.addEventListener("click", () => {
  const candidates = getVisiblePosts();
  const currentIndex = candidates.findIndex((post) => post.title === featuredTitle.textContent);
  const nextIndex = (currentIndex + 1) % candidates.length;
  const nextPost = candidates[nextIndex];
  setFeatured(nextPost);
});

footerYear.textContent = `Updated ${new Date().getFullYear()}`;
renderFilters();
renderPosts();
setFeatured(posts[1]);
setDesk(posts[0]);
