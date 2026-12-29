// One sample meeting, shared by the transcript and the notes that cite it. It is invented for
// this page, not a recording (#11).
export const SAMPLE_LINES = [
  {
    id: "s1",
    who: "Priya",
    lane: "Them",
    time: "00:12",
    text: "Can we agree on the launch date before Friday?",
  },
  {
    id: "s2",
    who: "Me",
    lane: "Me",
    time: "00:19",
    text: "Friday works if the export tests pass.",
  },
  {
    id: "s3",
    who: "Priya",
    lane: "Them",
    time: "00:27",
    text: "I'll run the export tests and write the release notes.",
  },
] as const;
