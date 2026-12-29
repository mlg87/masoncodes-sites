// Looks up the files site scripts write into src/assets/generated/. A site passes its own glob,
// because Vite resolves the pattern relative to the file that names it:
//   imageSet(import.meta.glob<string>("../assets/generated/*", { eager: true, import: "default" }))
export function imageSet(files: Record<string, string>) {
  const byName = new Map(
    Object.entries(files).map(([path, url]) => [path.slice(path.lastIndexOf("/") + 1), url]),
  );
  function file(name: string): string {
    const url = byName.get(name);
    if (!url) {
      throw new Error(`No generated image ${name}; run the site's images script`);
    }
    return url;
  }
  return {
    file,
    srcSet(name: string, widths: readonly number[], format: "avif" | "webp" | "png"): string {
      return widths.map((width) => `${file(`${name}-${width}.${format}`)} ${width}w`).join(", ");
    },
  };
}
