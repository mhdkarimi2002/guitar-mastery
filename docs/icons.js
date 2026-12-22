// Line icons share the same stroke width at sidebar and dashboard sizes.
const paths={
 start:'M4 20V4m1 1c5-4 9 4 15 0v9c-6 4-10-4-15 0',
 study:'M2 9l10-6 10 6-10 6-10-6Zm4 3v5c3 3 9 3 12 0v-5m4-3v7',
 theory:'M3 19V9m6 10V4m6 15v-7m6 7V6M2 20h20',
 literacy:'M2 5h20M2 10h20M2 15h20M2 20h20m10-6V7l6-2m-6 9a3 2 0 1 1-6 0 3 2 0 1 1 6 0',
 play:'M8 5v14l11-7z',
 pause:'M9 5v14m6-14v14',
 stop:'M6 6h12v12H6z',
 arrow:'M4 12h15m-6-6 6 6-6 6',
 ear:'M8 16v2a3.5 3.5 0 0 0 7 0c0-3 4-4 4-9A7 7 0 0 0 5 9m4 0a3 3 0 1 1 6 0c0 2-2 2-3 4',
 hand:'M9 13V5a1.5 1.5 0 0 1 3 0v6-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v7-3a1.5 1.5 0 0 1 3 0v5a7 7 0 0 1-7 7h-1c-3 0-4-1-6-4l-3-4a1.6 1.6 0 0 1 2.5-2L9 15',
 check:'m4 12 5 5L20 6',
 plus:'M12 5v14M5 12h14',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1m-2 6a5 5 0 1 1-10 0 5 5 0 0 1 10 0z',
 today:'M3 10 12 3l9 7v11h-7v-7h-4v7H3z',
 roadmap:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
 fretboard:'M5 4v16M12 4v16M19 4v16M3 6h18M3 12h18M3 18h18M5 6h7M19 12h1',
 repertoire:'M9 17V6l12-3v12M9 10l12-3M9 17a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0M21 15a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0',
 tools:'M4 20 9 4h6l5 16H4Zm7-4 9-12m-5 12H9',
 reviews:'M4 11a8 8 0 1 1 2 7M4 6v5h5m3-4v5l3 2',
 journal:'M5 6H2m3 6H2m3 6H2M4 3h16v18H4zM9 7h7m-7 4h6',
 guide:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 settings:'M3 7h5m4 0h9M3 17h10m4 0h4M8 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0m5 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 week:'M3 6h18v15H3zM7 3v5m10-5v5M3 11h18M7 15h1m4 0h1m4 0h1',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
 growth:'M12 21v-6Q1 15 2 6q10 0 10 9m0-3Q12 2 22 3q0 9-10 9'
};
export const icon=id=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`;
