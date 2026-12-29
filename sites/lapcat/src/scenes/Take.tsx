import styles from "./Take.module.css";

// Formats from the README's Export menu. The file names are the exports' own extensions.
const TRANSCRIPT_FORMATS = [
  { ext: ".md", name: "Markdown" },
  { ext: ".txt", name: "Plain text" },
  { ext: ".srt", name: "SubRip" },
  { ext: ".vtt", name: "WebVTT" },
];

// Sample search, invented for this page. The search fields are the README's.
const SAMPLE_HITS = [
  "Launch date: Friday, if export tests pass",
  "Export tests: Priya",
  "Release notes: Priya",
];

export function Take() {
  return (
    <div className={styles.layout}>
      <div className={styles.copy}>
        <h2>Take it with you.</h2>
        <p>
          Export a meeting as one Markdown file, with YAML front matter, the enhanced notes, your
          notes, and the transcript. Export the transcript on its own as Markdown, plain text,
          SubRip, or WebVTT.
        </p>
        <p className="muted">
          The sidebar search covers notes, enhanced notes, transcripts, titles, and participants.
        </p>
      </div>
      <div className={styles.stage} data-scene-visual="">
        <div className={styles.tiles}>
          <div className={styles.tile}>
            <span className={styles.ext}>.md</span>
            <span>Export Meeting: one file with the notes and transcript</span>
          </div>
          {TRANSCRIPT_FORMATS.map((f) => (
            <div key={f.ext} className={styles.tile}>
              <span className={styles.ext}>{f.ext}</span>
              <span>Transcript as {f.name}</span>
            </div>
          ))}
        </div>
        <div className={styles.search}>
          <span className={styles.field}>Search: export</span>
          <ul>
            {SAMPLE_HITS.map((hit) => (
              <li key={hit}>{hit}</li>
            ))}
          </ul>
          <p className={styles.caption}>Sample search, invented for this page.</p>
        </div>
      </div>
    </div>
  );
}
