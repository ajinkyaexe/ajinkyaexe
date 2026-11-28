// Auto-discovers every projectN/ folder. Add a folder = add a project.
const data = import.meta.glob("./project*/data.js", {
  eager: true,
  import: "default",
});
const covers = import.meta.glob("./project*/cover.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  import: "default",
  query: "?url",
});

const folderOf = (path) => path.split("/")[1]; // "project1"
const numOf = (id) => parseInt(id.replace("project", ""), 10);

const projects = Object.entries(data)
  .map(([path, meta]) => {
    const id = folderOf(path);
    const coverKey = Object.keys(covers).find((k) => folderOf(k) === id);
    return { id, ...meta, cover: coverKey ? covers[coverKey] : null };
  })
  .sort((a, b) => numOf(a.id) - numOf(b.id));

export default projects;