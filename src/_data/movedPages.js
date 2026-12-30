// One entry for each page of a project that moved to another address.
const { base, projects } = require("./moved.json");

module.exports = projects.flatMap(({ slug, title, pages }) =>
  pages.map((page) => ({
    title,
    file: `${slug}/${page}`,
    target: `${base}/${slug}/${page.replace(/(^|\/)index\.html$/, "$1")}`,
  }))
);
