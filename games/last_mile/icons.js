export const paths={box:'M3 7 12 2l9 5v11l-9 5-9-5zM3 7l9 5 9-5M12 12v11M8 4l9 5v5',bike:'M8 16a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm17 0a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM3 16l7-12 6 12H3l5-8M16 16 20 2h-3M8 4h5M20 2l1 14',paper:'M4 3h13v18H4zM17 8h4v11a2 2 0 0 1-2 2H4M7 7h7M7 11h7M7 15h3M12 15h2M7 18h7',food:'M5 9h14l2 12H3zM8 9V6a4 4 0 0 1 8 0v3M8 13v1M16 13v1',fragile:'M6 2h12l-2 8-4 3-4-3zM12 13v8M7 22h10',truck:'M2 5h13v13H2zM15 10h4l4 5v3h-8M8 18a3 3 0 1 1-6 0M22 18a3 3 0 1 1-6 0',plane:'m22 3-7 18-4-7-8-4zM11 14 22 3M7 17l-4 4',company:'M3 22V6l9-4 9 4v16zM8 22v-7h8v7M7 8h2M15 8h2M7 11h2M15 11h2',book:'M12 5C8 2 4 3 2 4v16c4-2 7-1 10 1 3-2 6-3 10-1V4c-4-2-7-1-10 1Zm0 0v16',car:'m3 10 2-6h14l2 6v10H3zM3 11h18M5 15h3M16 15h3M5 20v2M19 20v2',check:'m5 12 4 4L20 5'};
export const icon=name=>`<svg viewBox="${name==='bike'?'-3 0 29 24':'0 0 24 24'}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.box}"/></svg>`;

Object.assign(paths,{
 home:'M3 11 12 3l9 8M5 10v11h14V10M9 21v-7h6v7M9 8h6',
 flower:'M12 13v9M12 19c-6 0-7-4-7-4 5-1 7 4 7 4Zm0-3c5 0 7-4 7-4-5-1-7 4-7 4ZM12 4c-4-7-9 0-5 3-7 0-5 7 0 6-1 6 7 7 7 1 5 4 9-3 4-5 6-5-2-10-6-5Z',
 coffee:'M4 7h13v9a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM17 8h2a3 3 0 0 1 0 6h-2M7 2v2M11 1v3M15 2v2M2 22h19',
 bread:'M4 21V11C-1 8 3 3 7 4c2-4 8-4 10 0 5-1 8 4 3 7v10ZM8 9l2 3M13 7l2 3M8 17h8',
 lighthouse:'M8 21 10 9h4l2 12M8 9h8V4H8ZM7 4l5-3 5 3M4 22h16M9 15h6M1 5l4 1M19 6l4-1M11 6h2',
 medical:'M9 2h6v7h7v6h-7v7H9v-7H2V9h7Z',
 palette:'M12 2C5 2 1 7 2 14s10 11 12 6c1-3-4-4-1-6 2-2 8 2 9-3S18 2 12 2ZM7 7h.1M13 5h.1M18 8h.1M5 12h.1M7 17h.1',
 anchor:'M12 8v14M7 12h10M3 15c0 9 18 9 18 0M1 17l2-3 3 2M18 16l3-2 2 3M15 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
 snowflake:'M12 1v22M2 6l20 12M2 18 22 6M8 3l4 4 4-4M8 21l4-4 4 4M2 10l5-1-1-5M22 14l-5 1 1 5M6 20l1-5-5-1M18 4l-1 5 5 1',
 market:'M3 9V5h18v4M2 9h20l-1 5h-4l-2-2-3 2-3-2-2 2H3ZM4 14v8h16v-8M8 22v-5h8v5',
 hotel:'M4 22V3h16v19M9 22v-6h6v6M8 7h2M14 7h2M8 11h2M14 11h2M2 22h20',
 headphones:'M3 14v-3a9 9 0 0 1 18 0v3M3 12h4v10H3a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2ZM21 12h-4v10h4a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2Z',
 pizza:'M3 3c7-3 14 0 18 6L7 22ZM4 6c6-2 11 0 14 5M10 10h.1M8 16h.1M14 12h.1',
 noodles:'M3 12h18c0 12-18 12-18 0ZM7 21h10M7 9c-3-3 3-3 0-6M12 9c-3-3 3-3 0-6M17 9l3-8M20 10l3-8',
 gift:'M3 10h18v11H3ZM2 6h20v4H2ZM12 6v15M12 6C0 6 5-3 12 6Zm0 0c12 0 7-9 0 0Z',
 vase:'M8 2h8l-2 6c0 4 6 6 6 10s-16 4-16 0 6-6 6-10ZM7 14h10M8 18h8',
 cake:'M3 11h18v11H3ZM3 15c3 4 3-4 6 0s3-4 6 0 3-4 6 0M7 11V7M12 11V5M17 11V7M7 4v.1M12 2v.1M17 4v.1',
 crate:'M3 4h18v17H3ZM3 9h18M3 16h18M8 4v17M16 4v17M10 12h4',
 sun:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v7l4 2',
});
Object.assign(paths,{flag:'M5 23V2m0 1c5-5 9 5 15 0v11c-6 5-10-5-15 0',trophy:'M7 3h10v7a5 5 0 0 1-10 0ZM7 5H3v4a5 5 0 0 0 5 5M17 5h4v4a5 5 0 0 1-5 5M12 15v6M7 22h10'});
