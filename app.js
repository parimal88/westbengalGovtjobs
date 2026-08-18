function pad(n) {
  return String(n).padStart(2, "0");
}

function formatDate(d) {
  const months = [
    "Jan","Feb","Mar","Apr","May","Jun",
    "Jul","Aug","Sep","Oct","Nov","Dec"
  ];
  return `${pad(d.getDate())} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function countEntries(data) {
  return data.reduce((sum, cat) => sum + cat.entries.length, 0);
}

function renderRegister(data) {
  const root = document.getElementById("register");
  root.innerHTML = "";

  if (data.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No entries match that search.";
    root.appendChild(empty);
    return;
  }

  data.forEach((cat) => {
    const section = document.createElement("section");
    section.className = "category";

    const header = document.createElement("div");
    header.className = "category-header";
    header.innerHTML = `
      <span class="category-code">§${cat.code}</span>
      <div class="category-heading">
        <h2>${cat.title}</h2>
        <p>${cat.note}</p>
      </div>
      <span class="category-count">${cat.entries.length} link${cat.entries.length === 1 ? "" : "s"}</span>
    `;
    section.appendChild(header);

    const list = document.createElement("ul");
    list.className = "entry-list";

    cat.entries.forEach((entry, i) => {
      const li = document.createElement("li");
      li.className = "entry-row";
      li.innerHTML = `
        <a href="${entry.url}" target="_blank" rel="noopener noreferrer">
          <span class="entry-index">${pad(i + 1)}</span>
          <span class="entry-name">${entry.name}</span>
          <span class="entry-url">${entry.url.replace(/^https?:\/\//, "")}</span>
          <span class="entry-arrow" aria-hidden="true">&#8599;</span>
        </a>
      `;
      list.appendChild(li);
    });

    section.appendChild(list);
    root.appendChild(section);
  });
}

function filterData(data, query) {
  const q = query.trim().toLowerCase();
  if (!q) return data;

  return data
    .map((cat) => {
      const catMatches = cat.title.toLowerCase().includes(q);
      const entries = catMatches
        ? cat.entries
        : cat.entries.filter(
            (e) =>
              e.name.toLowerCase().includes(q) ||
              e.url.toLowerCase().includes(q)
          );
      return { ...cat, entries };
    })
    .filter((cat) => cat.entries.length > 0);
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("stamp-date").textContent = formatDate(new Date());
  document.getElementById("total-count").textContent = countEntries(LINKS);
  document.getElementById("category-count").textContent = LINKS.length;

  renderRegister(LINKS);

  const searchInput = document.getElementById("search");
  searchInput.addEventListener("input", (e) => {
    renderRegister(filterData(LINKS, e.target.value));
  });
});
