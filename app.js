// Sample blog posts
const posts = [
  {
    title: "My First Blog Post",
    date: "2025-10-01",
    tags: ["html", "css"],
    excerpt: "This is a simple blog post about starting with HTML and CSS."
  },
  {
    title: "Learning JavaScript",
    date: "2025-10-02",
    tags: ["javascript", "beginner"],
    excerpt: "Today I learned how powerful JavaScript can be for web development."
  },
  {
    title: "My E-commerce Project",
    date: "2025-10-02",
    tags: ["project", "html", "css", "javascript"],
    excerpt: "I built a simple e-commerce website using HTML, CSS, and JS."
  }
];

const postsContainer = document.getElementById("posts");
const tagsContainer = document.getElementById("tags");
const searchInput = document.getElementById("search");

let selectedTag = null;

// Render posts
function renderPosts(filter = "") {
  postsContainer.innerHTML = "";
  const filtered = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(filter.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(filter.toLowerCase());
    const matchesTag = !selectedTag || post.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  if (filtered.length === 0) {
    postsContainer.innerHTML = "<p>No posts found.</p>";
    return;
  }

  filtered.forEach(post => {
    const postEl = document.createElement("article");
    postEl.innerHTML = `
      <h2>${post.title}</h2>
      <small>${post.date}</small>
      <p>${post.excerpt}</p>
      <div>${post.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}</div>
    `;
    postsContainer.appendChild(postEl);
  });
}

// Render tags in sidebar
function renderTags() {
  const allTags = [...new Set(posts.flatMap(post => post.tags))];
  tagsContainer.innerHTML = "";
  allTags.forEach(tag => {
    const tagEl = document.createElement("span");
    tagEl.className = "tag";
    tagEl.textContent = tag;
    tagEl.onclick = () => {
      if (selectedTag === tag) {
        selectedTag = null;
      } else {
        selectedTag = tag;
      }
      renderPosts(searchInput.value);
      renderTags();
    };
    if (selectedTag === tag) tagEl.classList.add("active");
    tagsContainer.appendChild(tagEl);
  });
}

// Search event
searchInput.addEventListener("input", e => {
  renderPosts(e.target.value);
});

// Initialize
renderPosts();
renderTags();
