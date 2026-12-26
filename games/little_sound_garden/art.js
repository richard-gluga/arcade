const shapes={
 sun:`<g stroke="#e7a639" stroke-width="7"><path d="M100 20v12m0 136v12M20 100h12m136 0h12M43 43l9 9m96 96 9 9M43 157l9-9m96-96 9-9"/></g><circle cx="100" cy="100" r="51" fill="#f8cb5e"/><path d="M77 95v5m46-5v5m-32 17q9 8 18 0"/>`,
 sock:`<path d="M75 27h60v89q0 18-14 28l-56 32q-26 13-38-8t12-36l36-23Z" fill="#ee9693"/><path d="M75 49h60M75 68h60" stroke="#fff6da" stroke-width="12"/><path d="M112 123q-16-5-21 16m-43-12q21 9 21 38" stroke="#bd625d"/>`,
 moon:`<path d="M130 25a74 74 0 1 0 45 119A69 69 0 0 1 130 25Z" fill="#f8cf68"/><path d="M63 102q6 7 12 0m18 20q9 7 16-3"/><path d="m154 53 5 12 13 4-13 5-5 12-4-12-13-5 13-4Z" fill="#a5bfa1" stroke="none"/>`,
 mouse:`<ellipse cx="102" cy="124" rx="55" ry="49" fill="#bcb8c9"/><circle cx="54" cy="60" r="30" fill="#bcb8c9"/><circle cx="141" cy="60" r="30" fill="#bcb8c9"/><circle cx="54" cy="60" r="17" fill="#edb6b1" stroke="none"/><circle cx="141" cy="60" r="17" fill="#edb6b1" stroke="none"/><path d="M55 109q-3-61 44-59t47 59l-46 37Z" fill="#cfcbd8"/><path d="M158 141q37 5 18-39" fill="none" stroke="#c493a0"/><circle cx="79" cy="92" r="4"/><circle cx="120" cy="92" r="4"/><ellipse cx="100" cy="127" rx="8" ry="6" fill="#d98992"/><path d="m62 115-27-4m29 13-26 7m98-16 27-4m-29 13 26 7" stroke-width="3"/>`,
 fish:`<path d="m142 98 39-33v70l-39-25" fill="#e59e65"/><ellipse cx="89" cy="102" rx="61" ry="44" fill="#efb976"/><path d="m85 58 28-21 9 28m-37 78 28 18 9-26" fill="#e59e65"/><path d="M104 72q-18 30 0 60" fill="none"/><circle cx="60" cy="94" r="5"/><path d="M33 110q8 7 15-1"/><circle cx="34" cy="48" r="9" fill="#b8dfe0" stroke="none"/>`,
 fan:`<path d="M93 131v36H68v12h66v-12h-25v-36" fill="#ecc292"/><circle cx="100" cy="80" r="57" fill="#e1eddf"/><g class="fan-blades" fill="#81b4a6"><path d="M100 80Q57 27 89 29q29 2 11 51Z"/><path d="M100 80q68-13 53 15-17 24-53-15Z"/><path d="M100 80q-22 67-40 40-14-27 40-40Z"/></g><circle cx="100" cy="80" r="11" fill="#f6d47d"/>`,
 nest:`<path d="M24 108h152q-10 68-76 65t-76-65Z" fill="#ba956d"/><ellipse cx="100" cy="108" rx="76" ry="27" fill="#876d53"/><g fill="#e2ece0"><ellipse cx="74" cy="88" rx="20" ry="28" transform="rotate(-18 74 88)"/><ellipse cx="124" cy="88" rx="20" ry="28" transform="rotate(14 124 88)"/><ellipse cx="100" cy="99" rx="18" ry="25"/></g><path d="m36 120 126 22m-118 2 99 17m-88-26 97-13m-86 39 96-22" stroke="#d5b187" stroke-width="6"/>`,
 net:`<path d="m119 118 49 62" stroke="#cd9d67" stroke-width="16"/><path d="M57 35 45 107l64 25 43-65" fill="#e5efea"/><path d="m69 34-14 77m37-69-17 79m42-67-20 74M49 70l91 24M46 95l78 23" stroke="#90b5ad" stroke-width="3"/><ellipse cx="101" cy="55" rx="57" ry="29" transform="rotate(23 101 55)" fill="none" stroke="#d8b17b" stroke-width="10"/>`,
 tap:`<path d="M27 90h65V59h22v31h37q24 0 24 24v18h-32v-13H27Z" fill="#a3bdc3"/><path d="M78 39h50m-25-12v29" stroke="#d89983" stroke-width="12"/><path d="M158 145q-21 27 0 30 21-3 0-30Z" fill="#91cbd3" stroke="none"/>`,
 tiger:`<circle cx="55" cy="49" r="22" fill="#e5aa63"/><circle cx="145" cy="49" r="22" fill="#e5aa63"/><rect x="36" y="45" width="128" height="123" rx="53" fill="#f1b96f"/><path d="m83 45 5 27m29-27-5 27M37 88l24 7m-25 13 23 6m104-26-24 7m25 13-23 6" stroke-width="9"/><ellipse cx="100" cy="134" rx="35" ry="24" fill="#fff0cf" stroke="none"/><circle cx="75" cy="102" r="5"/><circle cx="125" cy="102" r="5"/><path d="m91 123 9 9 9-9Zm9 10v9m-14 2q14 9 28 0"/>`,
 pig:`<path d="m48 63-6-35 36 23m74 12 6-35-36 23" fill="#e99f9b"/><ellipse cx="100" cy="112" rx="66" ry="61" fill="#f2b3ac"/><circle cx="74" cy="98" r="5"/><circle cx="126" cy="98" r="5"/><ellipse cx="100" cy="130" rx="31" ry="22" fill="#e59093"/><path d="M88 126v6m24-6v6"/>`,
 pear:`<path d="M92 46q-14 6-17 32-7 20-27 39-24 33 4 51 42 29 94 0 26-19 2-51-21-20-28-40-4-32-28-31Z" fill="#b7c97a"/><path d="M100 48q-3-21 10-28" fill="none" stroke="#94735d" stroke-width="8"/><path d="M104 36q24-28 45-5-25 19-45 5Z" fill="#659d77"/><path d="M63 128q-10 22 7 27" stroke="#dce7ad" stroke-width="9"/>`,
 cat:`<path d="M41 91V29l43 30q16-5 32 0l43-30v62q12 77-59 79T41 91Z" fill="#e9b283"/><path d="m51 59 17 10m64 0 17-10" stroke="#da8d80" stroke-width="9"/><path d="M70 103q7-9 14 0m32 0q7-9 14 0m-39 18 9 8 9-8Zm9 9v9m-13 0q13 10 26 0M58 122l-28-6m29 19-27 5m110-18 28-6m-29 19 27 5"/>`,
 car:`<path d="m47 90 20-40h66l24 40q24 3 24 23v26H22v-28q0-21 25-21Z" fill="#e79689"/><path d="m62 88 17-28h44l17 28Z" fill="#d7e8e3"/><path d="M104 60v28"/><circle cx="58" cy="139" r="23" fill="#5b6862"/><circle cx="145" cy="139" r="23" fill="#5b6862"/><circle cx="58" cy="139" r="10" fill="#eee1c5" stroke="none"/><circle cx="145" cy="139" r="10" fill="#eee1c5" stroke="none"/><path d="M25 107h12m128 0h12" stroke="#fff0b3" stroke-width="9"/>`,
 ball:`<circle cx="100" cy="100" r="72" fill="#f5ce79"/><path d="M55 43q45 25 45 57t45 57M145 43q-45 25-45 57t-45 57" fill="#b4cbb7"/><path d="M28 100h144"/><path d="M55 62q-12 13-14 27" stroke="#fff5d6" stroke-width="8"/>`,
 bee:`<ellipse cx="83" cy="64" rx="25" ry="36" transform="rotate(-25 83 64)" fill="#e1edf1"/><ellipse cx="127" cy="62" rx="25" ry="36" transform="rotate(25 127 62)" fill="#e1edf1"/><ellipse cx="98" cy="119" rx="65" ry="43" fill="#efd077"/><path d="M88 80q-17 38 0 78m25-79q-13 41 0 79" stroke-width="14"/><path d="m160 115 19 5-19 7" fill="#536357"/><circle cx="56" cy="113" r="5"/><path d="M49 127q7 6 13-1m-9-44-6-15m21 13 2-17"/>`,
 dog:`<path class="wagging-tail" d="M48 151Q11 185 13 138q8 21 35 0" fill="#aa7c58"/><path d="M57 54Q17 35 20 98t40 12m83-56q40-19 37 44t-40 12" fill="#aa7c58"/><rect x="47" y="48" width="106" height="120" rx="48" fill="#dbb185"/><ellipse cx="80" cy="94" rx="20" ry="26" fill="#ad815e" stroke="none"/><circle cx="80" cy="98" r="5"/><circle cx="124" cy="98" r="5"/><ellipse cx="100" cy="136" rx="29" ry="23" fill="#f5dfbb" stroke="none"/><path d="m90 123 10 10 10-10Z"/><path d="M92 145v12q8 16 16 0v-12" fill="#e29b9c"/>`,
 duck:`<path d="M52 103q-20-22-28-5 4 64 67 64 65 0 64-48V86q17-14 8-35-8-26-34-23-43 7-28 51L91 99Z" fill="#f1cd71"/><path d="m156 66 28 8-29 12" fill="#db9b64"/><circle cx="141" cy="57" r="4"/><path d="M65 116q24 37 51 0" fill="#e8ba58"/>`,
 hat:`<path d="M51 120 67 46q30-18 61 0l20 74" fill="#c4b7cf"/><ellipse cx="100" cy="131" rx="78" ry="26" fill="#c4b7cf"/><path d="M57 96q44 15 85 0v22q-44 17-90 0Z" fill="#e2a38e"/>`,
 horse:`<path d="M57 167V92q-9-28 21-49l-2-22 26 17 22-18 3 26q14 11 14 32l31 35q13 17-2 29-29 14-50-7l-1 32Z" fill="#bb926c"/><path d="M76 43Q37 57 42 113l17-7q-3-35 34-57" fill="#785d49"/><circle cx="124" cy="80" r="4"/><circle cx="159" cy="123" r="3"/><path d="M131 137q12 7 20 0"/>`,
 leaf:`<path d="M42 157Q9 74 159 29q24 153-117 128Z" fill="#9fbe84"/><path d="M31 174 146 45m-48 59-6-43m7 44 42 4m-66 20-9-36m9 36 42 8" stroke="#628e6b" fill="none"/>`,
 lion:`<path d="m99 20 22 14 27-1 10 26 23 17-7 27 4 28-24 14-16 25-28-5-27 12-21-21-27-6-2-29-15-24 17-23 5-28 28-3Z" fill="#bc8c55"/><ellipse cx="102" cy="100" rx="48" ry="55" fill="#f2c979"/><circle cx="84" cy="90" r="5"/><circle cx="121" cy="90" r="5"/><ellipse cx="101" cy="123" rx="27" ry="21" fill="#f8e6bc" stroke="none"/><path d="m92 112 10 9 10-9Zm10 10v10m-14 1q14 8 27 0"/>`,
 rabbit:`<ellipse cx="74" cy="57" rx="20" ry="49" transform="rotate(-12 74 57)" fill="#f0dfcf"/><ellipse cx="129" cy="57" rx="20" ry="49" transform="rotate(12 129 57)" fill="#f0dfcf"/><path d="M69 30 78 72m54-42-9 42" stroke="#e6aeaa" stroke-width="13"/><ellipse cx="100" cy="132" rx="58" ry="49" fill="#f0dfcf"/><circle cx="80" cy="121" r="4"/><circle cx="122" cy="121" r="4"/><path d="m93 140 8 6 8-6" stroke="#d8989d"/><path d="M101 147v8m-11 0q11 7 22 0M59 144l-27-4m28 15-26 6m107-17 27-4m-28 15 26 6" stroke-width="3"/>`,
 ring:`<circle cx="100" cy="116" r="49" fill="none" stroke="#dbb35c" stroke-width="17"/><path d="m67 43 16-20h34l16 20-33 38Z" fill="#9ec9c6"/><path d="M67 43h66m-50-20 17 58 17-58" fill="none" stroke="#699c9a" stroke-width="3"/><path d="M37 56v16m-8-8h16m116 2v14m-7-7h14" stroke="#e2c17b" stroke-width="4"/>`,
 apple:`<path d="M100 65q-34-33-61-4-31 33 0 89 25 37 61 18 36 19 61-18 31-56 0-89-27-29-61 4Z" fill="#dd8c7e"/><path d="M100 66q-7-28 9-43" stroke="#94735d" stroke-width="8"/><path d="M106 43q5-30 40-20-6 28-40 20Z" fill="#99b682"/><path d="M58 82q-15 15-10 35" stroke="#f4c1a9" stroke-width="9"/>`,
 ant:`<path d="m78 95-31-24-19 4m54 38-40-4-20 19m66-2-26 26 4 17m51-73 32-25 21 5m-50 38 40-4 20 19m-67-2 27 26-3 17"/><ellipse cx="100" cy="142" rx="26" ry="34" fill="#b58469"/><ellipse cx="100" cy="103" rx="20" ry="24" fill="#c79779"/><circle cx="100" cy="64" r="28" fill="#c79779"/><path d="m88 39-11-19m36 19 12-19"/><circle cx="88" cy="61" r="4" fill="#536357"/><circle cx="112" cy="61" r="4" fill="#536357"/><path d="M90 75q10 9 20 0"/>`,
 egg:`<path d="M100 23c-29 0-61 66-61 104 0 69 122 69 122 0 0-38-32-104-61-104Z" fill="#f9e9cb"/><path d="M78 60q-20 24-24 52" stroke="#fffaf0" stroke-width="12"/><ellipse cx="108" cy="161" rx="24" ry="5" fill="#e6d4b4" stroke="none"/>`,
 elephant:`<path d="M66 72Q20 36 21 99t50 28m59-55q48-36 49 27t-50 28" fill="#b5becb"/><path d="M57 93q-9-60 43-60t43 60l-21 33v35q0 29-25 29-23 0-24-19" fill="#c2cbd4"/><path d="M87 126v35q0 6-6 5"/><circle cx="77" cy="91" r="4" fill="#536357"/><circle cx="123" cy="91" r="4" fill="#536357"/><path d="m69 110-3 28 16-16m49-12 3 28-16-16" fill="#fff1d5"/>`,
 goat:`<path d="M67 55Q40 19 68 15l20 42m45-2q27-36-1-40l-20 42" fill="#c2ac85"/><path d="m65 72-40-8q1 32 38 31m72-23 40-8q-1 32-38 31" fill="#dfd3bc"/><path d="M61 77q1-32 39-32t39 32l-9 64q-30 33-60 0Z" fill="#eee1ca"/><path d="m87 154 13 28 13-28" fill="#c9b99c"/><circle cx="79" cy="94" r="5" fill="#536357"/><circle cx="121" cy="94" r="5" fill="#536357"/><path d="m92 126 8 6 8-6m-20 16q12 8 24 0"/>`,
 gift:`<rect x="37" y="77" width="126" height="98" rx="6" fill="#a9c1b0"/><rect x="28" y="63" width="144" height="29" rx="7" fill="#bed3bc"/><path d="M88 65h25v110H88Z" fill="#e6a197"/><path d="M101 61Q46 71 50 35 54 6 101 61Zm0 0q55 10 51-26-4-29-51 26Z" fill="#eab0a5"/>`,
 igloo:`<path d="M21 156a79 79 0 0 1 158 0Z" fill="#dbe9e7"/><path d="M28 122h144M47 91h106M77 71v20m-23 0v31m48-31v31m45-31v31m-67 0v34m-38-34v34m108-34v34" stroke="#a5bfbd" stroke-width="3"/><path d="M81 159v-28q22-36 46 0v28Z" fill="#9fbcbe"/><path d="M91 160v-27q13-20 26 0v27Z" fill="#566e79"/><path d="M13 159h176" stroke="#bfd4d1" stroke-width="8"/>`,
 ink:`<path d="M55 78h90l15 38v53H40v-53Z" fill="#8699b8"/><path d="M62 53h76v28H62Z" fill="#61768e"/><rect x="61" y="115" width="78" height="37" rx="6" fill="#f4e6cd"/><path d="M101 119q-21 24 0 27 21-3 0-27Z" fill="#7185a9" stroke="none"/><path d="m126 59 39-44 12 13-42 39Z" fill="#d8b080"/><path d="m126 59-5 17 14-9" fill="#536357"/>`,
 jam:`<rect x="49" y="60" width="102" height="114" rx="16" fill="#cb7e87"/><path d="M43 48q57-20 114 0v26H43Z" fill="#f3e0b7"/><path d="M58 40v35m25-39v39m29-39v39m28-35v35" stroke="#df9b8d" stroke-width="7"/><rect x="60" y="96" width="80" height="54" rx="7" fill="#f8e9d0"/><path d="M83 116q17-13 34 0 0 20-17 26-17-6-17-26Z" fill="#db8b89"/><path d="m91 107 9 8 9-8" stroke="#7b9d72" stroke-width="5"/>`,
 jug:`<path d="M131 65q65-13 50 45-10 26-45 17" stroke="#86aaa7" stroke-width="16"/><path d="M43 38h88l10 115q2 23-37 23H79q-38 0-36-23l8-82-21-25Z" fill="#add0c6"/><path d="M54 41h66m-61 54-4 48" stroke="#d5e8d8" stroke-width="9"/><path d="M49 128h86" stroke="#e9d5a7" stroke-width="13"/>`,
 kite:`<path d="M99 118q57 22 8 43-37 16 7 27" stroke="#9b8a74"/><path d="m103 161-17-9v18Zm1 0 17-8v17Z" fill="#d99f9b"/><path d="m101 13 59 46-59 78L42 59Z" fill="#f2cc7f"/><path d="M101 13v124L42 59Z" fill="#e6a298"/><path d="m101 13 59 46-59 78V13ZM42 59h118" fill="none" stroke="#8c997e" stroke-width="3"/>`,
 key:`<circle cx="70" cy="65" r="39" fill="#e2bd6b"/><path d="m91 91 68 68 17-17-18-18-13 13-13-13 13-13-35-35" fill="#e2bd6b"/><circle cx="66" cy="61" r="14" fill="#f7f3e8"/><path d="m105 108 42 42" stroke="#f7d997" stroke-width="5"/>`,
 octopus:`<path d="M51 106q-14 34-27 30-13-8-15 3 4 30 34 15l13-10q-15 44 9 37 13-7 15-34-1 45 21 38 12-5 8-36 15 42 34 28 10-13-12-35 36 33 50 12 10-19-13-17-13 4-22-31" fill="#d2afc3"/><path d="M48 107V83q0-55 51-55t51 55v24q-48 29-102 0Z" fill="#d2afc3"/><circle cx="78" cy="84" r="5" fill="#536357"/><circle cx="122" cy="84" r="5" fill="#536357"/><path d="M90 101q10 10 20 0"/>`,
 orange:`<circle cx="100" cy="110" r="65" fill="#eeb070"/><path d="M100 46q4-23 12-27" stroke="#94735d" stroke-width="7"/><path d="M109 34q26-27 49-7-16 28-49 7Z" fill="#96b789"/><path d="M59 86q-10 15-10 30" stroke="#f9d4a0" stroke-width="9"/><g fill="#dc9d5f" stroke="none"><circle cx="132" cy="132" r="3"/><circle cx="145" cy="119" r="3"/><circle cx="124" cy="146" r="3"/><circle cx="141" cy="144" r="3"/></g>`,
 queen:`<path d="M52 179q4-63 48-63t48 63Z" fill="#b9acc9"/><path d="m82 124 18 19 18-19" fill="#f8e7c8"/><path d="M60 89q-11-42 40-42t40 42v36H60Z" fill="#98745c"/><ellipse cx="100" cy="85" rx="29" ry="38" fill="#e6b78e"/><circle cx="89" cy="82" r="3" fill="#536357"/><circle cx="111" cy="82" r="3" fill="#536357"/><path d="M92 97q8 7 16 0"/><path d="m65 53-6-30 25 13 16-23 16 23 25-13-6 30Z" fill="#efcc7d"/><circle cx="100" cy="43" r="5" fill="#d68b8d"/><path d="M100 143v30" stroke="#e9d2a3" stroke-width="6"/>`,
 quilt:`<rect x="27" y="30" width="146" height="146" rx="9" fill="#e4c99c"/><path d="M31 35h45v44H31Zm94 0h44v44h-44ZM78 81h45v45H78Zm-47 47h45v44H31Zm94 0h44v44h-44Z" fill="#a8c4b4" stroke="none"/><path d="M78 35h45v44H78ZM31 81h45v45H31Zm94 0h44v45h-44Zm-47 47h45v44H78Z" fill="#e1a29a" stroke="none"/><path d="M77 31v145m47-145v145M27 80h146M27 127h146" stroke="#f8e8cc" stroke-width="3" stroke-dasharray="3 5"/><path d="m37 41 27 27m74-27 20 27M87 91l27 25m-76 24 25 24m76-25 18 25" stroke="#f6dfb8" stroke-width="3"/>`,
 umbrella:`<path d="M102 82v78q0 24-22 20-14-4-13-18" stroke="#94735d" stroke-width="9"/><path d="M100 18v19" stroke-width="7"/><path d="M20 105q5-66 80-72 75 6 80 72-24-17-52 0-28-17-56 0-28-17-52 0Z" fill="#e1a0a0"/><path d="M72 105q0-52 28-72 28 20 28 72-28-17-56 0Z" fill="#f0cf86"/><path d="m36 33-5 13m137-15-5 13m17 81-5 13m-153-9-5 13" stroke="#9abec8" stroke-width="5"/>`,
 underpants:`<path d="M27 57h146v27q-38 10-48 65H75Q65 94 27 84Z" fill="#b8cbd9"/><path d="M27 57h146v20H27Z" fill="#f3e3c2"/><path d="M28 86q40 18 47 63m98-63q-40 18-48 63" stroke="#f3e3c2" stroke-width="10"/><path d="m98 92 5 10 11 2-8 8 2 12-10-6-11 6 2-12-8-8 12-2Z" fill="#e8c777" stroke="none"/>`,
 van:`<path d="M27 51h94l49 43 9 45H24V59q0-8 3-8Z" fill="#b2c3a0"/><path d="M121 63v37h37l-37-37Z" fill="#e0ece6"/><path d="M42 66h51v36H42Z" fill="#dce9e4"/><path d="M112 55v83m10-26h13"/><circle cx="56" cy="142" r="23" fill="#5b6862"/><circle cx="146" cy="142" r="23" fill="#5b6862"/><circle cx="56" cy="142" r="10" fill="#eee1c5" stroke="none"/><circle cx="146" cy="142" r="10" fill="#eee1c5" stroke="none"/><path d="M166 110h9" stroke="#f8dfab" stroke-width="9"/>`,
 violin:`<path d="M81 72q-30-12-36 13-4 18 12 26-27 18-17 45 13 34 51 18 39-17 30-43-7-18-25-16 13-15 3-31Z" fill="#c99b70"/><path d="m83 91 35-66 13 7-35 66Z" fill="#946f52"/><path d="m114 27 3-14 22 9-9 14" fill="#b18b64"/><path d="m126 20-63 137m-5-24q-14 0-10 14m44 9q14 0 10-14" stroke-width="3"/><path d="m139 67 26 110" stroke="#c6a777" stroke-width="8"/><path d="m146 66 26 109" stroke="#f1dcb5" stroke-width="3"/>`,
 web:`<path d="M100 19v162M19 100h162M43 43l114 114m0-114L43 157" stroke="#91aaa5" stroke-width="3"/><path d="m100 32 47 21 21 47-21 47-47 21-47-21-21-47 21-47Zm0 29 27 12 12 27-12 27-27 12-27-12-12-27 12-27Zm0 24 11 4 4 11-4 11-11 4-11-4-4-11 4-11Z" stroke="#9fb9b0" stroke-width="4"/><path d="M145 112v22m-9 3-10-7m9 15-12 2m27-10 10-7m-9 15 12 2" stroke-width="3"/><ellipse cx="143" cy="142" rx="10" ry="13" fill="#927d91" stroke-width="3"/><circle cx="140" cy="139" r="1.8" fill="#f6eee1" stroke="none"/><circle cx="146" cy="139" r="1.8" fill="#f6eee1" stroke="none"/>`,
 whale:`<path d="M143 108q14-11 15-39 15 9 11 29 11-14 25-10-3 36-47 45-15 36-66 36-57 0-61-40-6-43 40-51 52-11 83 30Z" fill="#9bbac9"/><path d="M35 139q45 35 106-8" fill="#d9e6df"/><circle cx="51" cy="111" r="5" fill="#536357"/><path d="M36 126q12 10 24 0m32-7q-4 29 20 26"/><path d="M84 71V37q0-17-15-12m16 12q0-24 16-20" stroke="#a4cdd0" stroke-width="8"/>`,
 fox:`<path d="m41 92-2-65 46 35q15-4 30 0l46-35-2 65-13 57-46 29-46-29Z" fill="#dba077"/><path d="m50 56 22 16m56 0 22-16" stroke="#edc8b2" stroke-width="10"/><path d="m46 111 54 45 54-45-8 38-46 29-46-29Z" fill="#f6e5ca"/><circle cx="74" cy="107" r="5" fill="#536357"/><circle cx="126" cy="107" r="5" fill="#536357"/><path d="m91 150 9 7 9-7Z" fill="#536357"/>`,
 box:`<path d="m38 75 62 27 62-27v77l-62 27-62-27Z" fill="#d2af7d"/><path d="M100 102v77"/><path d="m38 75 62 27 25-30-60-25Zm62 27 62-27 24 26-60 27Z" fill="#e6c79a"/><path d="m38 75-23 28 60 25 25-26m62-27-24-28-38 17" fill="#e6c79a"/><path d="m70 155 17 8m28 0 17-8" stroke="#f2ddbb" stroke-width="5"/>`,
 yak:`<path d="M58 57Q20 61 26 27q11 22 41 14m75 16q38 4 32-30-11 22-41 14" fill="#d9c6a5"/><path d="m52 71-18 25 14 12-3 28 18 6 5 29 25-4 19 13 20-16 23-9-2-25 16-22-15-24-1-27-28-13-25 9-25-7Z" fill="#aa8b70"/><path d="m66 50 3 37 18-15 14 19 13-20 18 13 2-35" fill="#806b59"/><ellipse cx="100" cy="135" rx="34" ry="25" fill="#d6b99b"/><circle cx="77" cy="103" r="5" fill="#536357"/><circle cx="124" cy="103" r="5" fill="#536357"/><path d="M88 132v5m24-5v5m-20 13q8 4 16 0"/>`,
 'yo-yo':`<path d="M100 116q-31-31-6-53 28-25 14-44" stroke="#94735d" stroke-width="4"/><ellipse cx="113" cy="134" rx="41" ry="46" fill="#e1aa76"/><ellipse cx="88" cy="134" rx="41" ry="46" fill="#d89896"/><circle cx="88" cy="134" r="24" fill="#f3cc87"/><circle cx="88" cy="134" r="7" fill="#d89896"/><path d="M69 108q-12 7-14 22" stroke="#f6c7b2" stroke-width="6"/>`,
 zebra:`<path d="M56 170V90q-8-29 20-48l-1-26 24 20 26-20 2 31q14 10 14 32l31 36q12 17-3 29-27 14-50-7v33Z" fill="#ece7d9"/><path d="M77 42Q38 57 41 114l18-6q-4-32 34-57" fill="#59625d"/><path d="m70 63 18 13m-27 5 23 14m-25 8 25 12m-25 9 25 12m-25 9 25 12m29-99 7 13m13 32-12 11m25 3-12 11" stroke="#59625d" stroke-width="8"/><circle cx="123" cy="82" r="4" fill="#536357"/><path d="m153 114 18 18-11 10-21-19" fill="#848b83"/>`,
 zip:`<path d="M48 24h41v152H48Zm63 0h41v152h-41Z" fill="#b4c8c0"/><path d="m80 29 10 8-10 8 10 8-10 8 10 8-10 8 10 8m30-56-10 8 10 8-10 8 10 8-10 8 10 8-10 8m-20 32 10 8-10 8 10 8-10 8 10 8-10 8m20-48-10 8 10 8-10 8 10 8-10 8 10 8" stroke="#8d9d98" stroke-width="6"/><rect x="83" y="84" width="34" height="29" rx="5" fill="#dbba7c"/><path d="M92 101v37q8 9 16 0v-37Z" fill="#eed19a"/><path d="M100 119v10" stroke="#8d9d98" stroke-width="4"/>`,
 anchor:`<circle cx="100" cy="38" r="19" fill="#97bdcd"/><circle cx="100" cy="38" r="7" fill="#fff6dc"/>
   <path d="M92 56h16v91q33-4 46-33l-15-3 34-25 6 44-12-9q-14 39-67 58-53-19-67-58l-12 9 6-44 34 25-15 3q13 29 46 33Z" fill="#8bb3cb"/>
   <rect x="54" y="65" width="92" height="17" rx="8" fill="#f3c673"/><path d="M99 94v42" stroke="#d6edf2" stroke-width="5"/>`,
 arrow:`<path d="M30 153v-33l36-33v39h40l-34 36H39Z" fill="#89c3b6"/>
   <path d="m50 105-1 38 38 1" stroke="#fff7d8" stroke-width="5"/><path d="M24 175 143 56" stroke-width="15"/><path d="M24 175 143 56" stroke="#deb17b" stroke-width="7"/>
   <path d="m87 47 88-23-23 88-20-44Z" fill="#ed9588"/><path d="m132 68 43-44-23 88Z" fill="#d97973"/>`,
 boat:`<path d="M99 25v108" stroke-width="7"/><path d="M100 24h40l-40 19Z" fill="#ed9580"/>
   <path d="m87 48-57 70h57Z" fill="#f4cb69"/><path d="M110 48q41 26 49 70h-49Z" fill="#9bcbd0"/>
   <path d="M21 130h158l-26 37H51Z" fill="#d98374"/><path d="M40 143h118" stroke="#fff1ca" stroke-width="7"/>
   <path d="M20 169q13 12 27 0t27 0 27 0 27 0 27 0 27 0" stroke="#72b0bc" stroke-width="8"/>`,
 banana:`<path d="M123 31l21-10 6 27q36 38 7 88-26 46-98 34l-35-18 4-13q60 6 86-29 24-32 9-79Z" fill="#f5d16b"/>
   <path d="M37 148q117 14 108-86" stroke="#d6a344" stroke-width="6"/><path d="M61 141q62-5 73-63" stroke="#fff0aa" stroke-width="7"/>
   <path d="m122 32 22-11 3 11-22 9ZM28 138l9 3-4 16-11-7Z" fill="#a78055"/>`,
 cup:`<path d="M134 68q54-18 46 23-4 25-49 34" stroke-width="21"/><path d="M134 68q54-18 46 23-4 25-49 34" stroke="#79b9b1" stroke-width="12"/>
   <path d="M29 54h115l-5 80q-1 22-22 22H57q-21 0-23-22Z" fill="#95cdc0"/><ellipse cx="86.5" cy="54" rx="57.5" ry="14" fill="#d9efe6"/>
   <path d="M86 98c-24-28-47 6 0 34 47-28 24-62 0-34Z" fill="#fff3d1" stroke="none"/><path d="M45 77l2 33" stroke="#def3df" stroke-width="7"/>`,
 cake:`<path d="M22 164h156" stroke="#89b9b0" stroke-width="11"/><rect x="32" y="85" width="136" height="73" rx="8" fill="#edc184"/>
   <path d="M35 131h130" stroke="#fff1d6" stroke-width="12"/><path d="M30 87q0-19 70-19t70 19v17q-9 17-21 0t-22 5-24-1-27 1-24-4-22-1Z" fill="#f1a7a4"/>
   <path d="M30 86q70 23 140 0" stroke="#ce7d83"/><rect x="91" y="47" width="18" height="37" rx="3" fill="#88bcb6"/>
   <path d="M94 65l12-7m-12 19 12-7" stroke="#e2efe1"/><path d="M100 12Q79 41 100 43q20-2 0-31Z" fill="#f9c95c"/>`,
 dolphin:`<path d="M67 66Q80 42 118 36l-5 30" fill="#729db9"/>
   <path d="M21 102q1-9 25-18 12-34 59-27 54 8 55 78 18-8 28 14-18-2-28 10-14-15-35-9 5-17 22-16-24-39-78-23-17 5-25-3-26 7-23-6Z" fill="#90bfd4"/>
   <path d="M46 106q64-33 98 20-32-27-79-16-10 4-19-4" fill="#d9eef0" stroke="none"/><path d="M82 96q4 24 34 28l-9-26" fill="#78adca"/>
   <path d="M62 84v1" stroke-width="10"/><path d="M31 104q20 1 23-6"/><path d="m35 57-10-6m19-6-3-11" stroke="#8bcad3" stroke-width="7"/>`,
 dinosaur:`<path d="m70 104 10-20 15 13 18-17 8 20 18-4-4 18 18 3-7 14" fill="#e9b66c"/>
   <path d="M38 72Q8 71 24 47 32 24 58 27q27 0 26 34l-2 41q28-14 52 14t49-4q-2 40-52 43v21h-22l-4-19H79l-4 19H52l2-28Q36 132 45 98l6-26Z" fill="#9cc68b"/>
   <path d="M48 73q16 1 18-8M55 46v1" stroke-width="6"/><path d="M28 55v1"/><path d="M103 114v1m14 10v1m-29-3v1" stroke="#619a75" stroke-width="11"/><path d="M57 89q-13 39 9 50" stroke="#deeba8" stroke-width="10"/>`,
 elbow:`<path d="M31 86 91 141q16 17 38 5l42-25q13-7 3-19l-11-15-51 19-42-55Z" fill="#eab48c"/>
   <path d="M18 85l42-46 29 32-41 42Z" fill="#8cbeb9"/><path d="m42 100 36-39" stroke="#e4f2de" stroke-width="7"/>
   <path d="M90 160l-6 14m28-13 2 17m17-22 10 13" stroke="#df8261" stroke-width="7"/><path d="m101 134 9 3" stroke="#bd795e"/>`,
 elf:`<path d="M55 173q0-44 45-44t45 44Z" fill="#75b096"/><path d="m70 133-10 19 22-4 18 16 18-16 22 4-10-19" fill="#ed9887"/>
   <path d="M53 95 21 82q4 37 36 41m90-28 32-13q-4 37-36 41" fill="#edbe98"/>
   <ellipse cx="100" cy="101" rx="51" ry="43" fill="#f3c69b"/><path d="M75 102v1m50-1v1" stroke-width="9"/><path d="M87 118q13 15 26 0"/>
   <path d="M47 72Q64 4 160 26q-24 12-18 44Z" fill="#85bd94"/><rect x="39" y="63" width="122" height="21" rx="10" fill="#ed9b88"/><circle cx="160" cy="28" r="13" fill="#f6ce74"/>`,
 frog:`<path d="M77 155Q21 176 20 132q0-28 38-14m65 37q56 21 57-23 0-28-38-14" fill="#7caf73"/>
   <ellipse cx="100" cy="135" rx="44" ry="36" fill="#d6df8a"/>
   <path d="M42 75Q27 22 64 22q23 0 29 27h14q6-27 29-27 37 0 22 53 26 62-58 62T42 75Z" fill="#9ac97d"/>
   <g fill="#fff9df"><circle cx="66" cy="53" r="20"/><circle cx="134" cy="53" r="20"/></g><path d="M69 55v2m62-2v2" stroke-width="14"/>
   <path d="M63 94q37 38 74 0M45 171l19-12 10 14m81-2-19-12-10 14"/><path d="M47 88h5m96 0h5" stroke="#edaa93" stroke-width="9"/>`,
 fork:`<g transform="rotate(24 100 100)"><path d="M70 18v50q0 19 21 24l-5 74q0 18 14 18t14-18l-5-74q21-5 21-24V18h-11v44h-13V18H94v44H81V18Z" fill="#b4cbd0"/>
   <path d="M89 116h22l3 50q0 18-14 18t-14-18Z" fill="#e7a396"/><path d="M98 127v37" stroke="#f6d1b1"/></g>`,
 gate:`<rect x="18" y="42" width="20" height="132" rx="5" fill="#aa835f"/><rect x="162" y="42" width="20" height="132" rx="5" fill="#aa835f"/>
   <path d="M45 160V66l10-12 11 12v94Zm30 0V53l10-12 11 12v107Zm30 0V53l10-12 11 12v107Zm30 0V66l10-12 11 12v94Z" fill="#e8bf86"/>
   <path d="M45 143 144 81h12v12L56 155H45Z" fill="#cc995f"/><path d="M40 74h120v15H40Zm0 66h120v15H40Z" fill="#e8bf86"/>
   <path d="M32 81h20m-20 66h20m91-40h26" stroke-width="9"/>`,
 guitar:`<path d="M63 102q0-33 25-32 41 1 41 40-1 23-32 26 1 45-38 43-37-3-40-42-1-39 44-35Z" fill="#ebb568"/>
   <path d="m84 103 66-70 16 16-69 69Z" fill="#ab7856"/><circle cx="84" cy="115" r="19" fill="#765947"/>
   <path d="m137 44 23-27 23 22-28 23Z" fill="#d99b68"/><path d="m148 28-7-6m30 29 6 6m-22-21L54 141m109-98L61 148" stroke="#f9e4bc" stroke-width="3"/>
   <path d="m42 131 27 27" stroke-width="10"/>`,
 house:`<path d="M135 73V34h24v62" fill="#c4866c"/><path d="M38 87v85h124V87l-62-53Z" fill="#f4d699"/>
   <path d="M18 89 100 20l82 69-13 16-69-57-69 57Z" fill="#d98373"/><path d="M101 171v-50q20-25 40 0v50Z" fill="#8cb7a4"/>
   <rect x="55" y="102" width="31" height="35" rx="3" fill="#c5e5e9"/><path d="M70 103v34m-14-18h30m24 25v2"/><circle cx="100" cy="80" r="10" fill="#c5e5e9"/>`,
 heart:`<path d="M100 175Q18 113 18 73C18 27 73 13 100 56 127 13 182 27 182 73q0 40-82 102Z" fill="#e88383"/>
   <path d="M36 77Q37 51 60 49" stroke="#ffd3bb" stroke-width="10"/><path d="M72 93v2m56-2v2" stroke-width="9"/><path d="M89 110q11 13 22 0"/>`,
 insect:`<path d="m67 84-31-15-8-17m36 56-42 6m48 23-32 22m95-75 31-15 8-17m-36 56 42 6m-48 23 32 22M83 52 66 21m51 31 17-31" stroke-width="6"/>
   <ellipse cx="100" cy="67" rx="43" ry="32" fill="#536357"/><path d="M85 54v1m30-1v1" stroke="#fff5d8" stroke-width="9"/>
   <ellipse cx="100" cy="121" rx="57" ry="56" fill="#ed8a74"/><path d="M100 65v112"/>
   <path d="M75 94v1m-10 32v1m15 19v1m45-54v1m10 32v1m-15 19v1" stroke-width="18"/>`,
 iguana:`<path d="m65 106 14-39 15 19 15-27 13 30 19-15 1 29 25-9-7 31" fill="#e0b164"/>
   <path d="M44 96q-26 3-24-22 0-15 27-27 34-11 40 41 77-23 88 35 11 61-75 46 54-10 45-30-8-16-59-6Q36 141 44 96Z" fill="#94bf75"/>
   <path d="M55 102q-8 31 24 35l-10-31" fill="#e7d780"/><circle cx="56" cy="66" r="11" fill="#fff1b8"/><path d="M56 65v3m-31 16q12 6 23-1"/>
   <path d="m83 112 8 27-19 12m60-39-16 13 10 18" stroke="#679468" stroke-width="12"/><path d="M100 94v6m19-6v6m18-3-2 6" stroke="#68996b" stroke-width="8"/>`,
 jelly:`<ellipse cx="100" cy="150" rx="87" ry="24" fill="#c2dcd7"/>
   <path d="M33 134 48 73q2-22 26-20 26-14 52 0 24-2 26 20l15 61q3 22-25 17-12 11-42 5-30 5-42-5-28 5-25-17Z" fill="#eb8995"/>
   <path d="M58 151 73 80m69 71-15-71M100 155V92" stroke="#cc677c" stroke-width="6"/>
   <path d="M55 67q44 21 89 0M47 128l9-39" stroke="#f8bebd" stroke-width="8"/><circle cx="99" cy="43" r="15" fill="#ca6062"/><path d="M100 36q1-17 19-20"/>`,
 jacket:`<path d="m70 39-29 13-26 79 29 10 14-36-2 68h88l-2-68 14 36 29-10-26-79-29-13Z" fill="#8aaeca"/>
   <path d="M100 71 66 53l3-25 31 9 31-9 3 25Z" fill="#6d8ba7"/><path d="M100 49v122M22 118l24 9m108 0 24-9" stroke="#f6dc9e" stroke-width="7"/>
   <path d="m63 130 21-14m53 14-21-14M96 75v13" stroke-width="7"/>`,
 kettle:`<path d="M64 92Q48 21 109 21t43 71" stroke-width="17"/><path d="M64 92Q48 21 109 21t43 71" stroke="#bc9065" stroke-width="8"/>
   <path d="M54 109 31 73 12 82l35 70q3 15 17 15h92q21 0 17-35-4-42-43-59H92q-23 9-38 36Z" fill="#84beb8"/>
   <path d="M77 81q27-40 64 0Z" fill="#a2d3ca"/><circle cx="109" cy="57" r="10" fill="#d0a37a"/>
   <path d="M66 150h94" stroke="#f4d693" stroke-width="9"/><path d="M70 130q0-21 17-29" stroke="#cce9da" stroke-width="9"/><path d="M19 59q14-9 5-16t4-15" stroke="#9abebb" stroke-width="6"/>`,
 koala:`<g fill="#abbcc8"><circle cx="52" cy="69" r="39"/><circle cx="148" cy="69" r="39"/></g>
   <g fill="#edb3ab" stroke="none"><circle cx="52" cy="69" r="24"/><circle cx="148" cy="69" r="24"/></g>
   <path d="M35 115q0-53 51-65l-3-11 17 8 11-13 3 15q49 9 51 66 3 52-65 52t-65-52Z" fill="#bacad5"/>
   <ellipse cx="100" cy="134" rx="33" ry="24" fill="#f1eee1" stroke="none"/><path d="M69 106v2m62-2v2" stroke-width="10"/>
   <path d="M85 124q3-25 15-25t15 25q0 10-15 10t-15-10Z" fill="#465657"/><path d="M91 143q9 8 18 0"/>`,
 lamp:`<path d="M91 84h18v73h-18Z" fill="#b28d65"/><path d="M52 176q0-23 48-23t48 23Z" fill="#8ebbb4"/>
   <circle cx="100" cy="93" r="22" fill="#ffdd83"/><path d="M143 86v43"/><circle cx="143" cy="130" r="7" fill="#edb566"/>
   <path d="M57 28h86l26 69H31Z" fill="#f4cb7c"/><path d="M83 30 72 94m45-64 11 64" stroke="#e2a05b" stroke-width="7"/>
   <path d="m50 115-13 13m35-10-5 18m100-20 11 8" stroke="#e6b256" stroke-width="6"/>`,
 lemon:`<path d="M112 61Q78 12 38 46q19 37 74 15Z" fill="#92bb7e"/><path d="M118 68 64 47" stroke="#689474"/>
   <path d="M47 108q5-60 83-57 32-22 32 13 34 44-17 85-26 23-82 16-35 17-31-16-14-23 15-41Z" fill="#f6d966"/>
   <path d="M62 110q12-31 40-37" stroke="#fff0a3" stroke-width="10"/><path d="M131 123v1m-15 13v1m26-36v1" stroke="#dfaa50" stroke-width="6"/>`,
 mushroom:`<path d="M79 94h42l11 54q6 31-32 31t-32-31Z" fill="#f9e3b7"/>
   <path d="M20 103q8-80 80-80t80 80q0 21-80 12-80 9-80-12Z" fill="#dc7c6d"/>
   <g fill="#fff1d0" stroke="none"><circle cx="61" cy="80" r="15"/><circle cx="99" cy="49" r="14"/><circle cx="137" cy="79" r="17"/><circle cx="96" cy="94" r="8"/></g>
   <path d="M86 140v1m28-1v1" stroke-width="8"/><path d="M94 152q6 7 12 0"/>`,
 mitten:`<path d="M76 151 44 97q-18-34 3-41 16-5 32 28l-1-25q0-39 36-39t36 40l-3 46q-2 30-14 45Z" fill="#e1969c"/>
   <rect x="66" y="143" width="76" height="32" rx="8" fill="#a99dc2"/><path d="M83 151v16m21-16v16m21-16v16" stroke="#e5d9df" stroke-width="5"/>
   <path d="M112 55v46M92 67l40 22m-40 0 40-22" stroke="#ffedd3" stroke-width="6"/>`,
 nose:`<path d="M98 29q-14 3-18 26L66 99q-30 3-30 28 3 23 34 24 14 16 30 16t30-16q31-1 34-24 0-25-30-28l-14-44q-4-23-22-26Z" fill="#e9ac88"/>
   <path d="M59 143q10-18 25-1m32 0q15-17 25 1" stroke="#9c6755" stroke-width="8"/><path d="m97 64-9 38" stroke="#ffd4ab" stroke-width="11"/>
   <path d="M21 73q14 17 30 4M179 73q-14 17-30 4" stroke-width="6"/>`,
 nut:`<path d="M48 71h104q7 74-52 102-59-28-52-102Z" fill="#c68f60"/>
   <path d="M64 97q0 29 17 42" stroke="#f2c78e" stroke-width="9"/><path d="M95 51q-1-22 18-32l10 10q-16 3-15 25Z" fill="#9d7652"/>
   <path d="M37 79q0-35 63-35t63 35q0 12-63 12T37 79Z" fill="#a87859"/><path d="m59 68 7 6 8-6m16 0 8 6 8-6m16 0 8 6 8-6" stroke="#dfab76"/>`,
 otter:`<path d="M69 141q-35 13-45-16-9 46 55 45" fill="#966749"/>
   <ellipse cx="101" cy="132" rx="55" ry="49" fill="#b78a61"/><ellipse cx="101" cy="138" rx="36" ry="39" fill="#f0d6ad" stroke="none"/>
   <g fill="#b78a61"><circle cx="52" cy="48" r="16"/><circle cx="148" cy="48" r="16"/><ellipse cx="100" cy="72" rx="63" ry="48"/></g>
   <ellipse cx="100" cy="89" rx="39" ry="27" fill="#f7dfb8" stroke="none"/><path d="M70 65v2m60-2v2" stroke-width="9"/>
   <path d="m89 79 11 8 11-8Z" fill="#536357"/><path d="M100 87v9m-13-2q5 9 13 2 8 7 13-2M65 85l-34-5m36 13-31 7m99-15 34-5m-36 13 31 7" stroke-width="3"/>
   <path d="M54 132q29-8 28 10t-24 5m88-15q-29-8-28 10t24 5" fill="#bc8b60"/><path d="M86 156q-20-24 13-30 32 4 15 30Z" fill="#edaa96"/>`,
 olive:`<path d="M123 62q22-42 52-32-1 36-52 32Z" fill="#7ca77b"/><path d="M125 60Q105 17 73 19q2 42 52 41Z" fill="#a6c585"/>
   <path d="m112 82 24-42" stroke="#876e55" stroke-width="7"/><ellipse cx="90" cy="119" rx="50" ry="65" transform="rotate(35 90 119)" fill="#a3b962"/>
   <ellipse cx="64" cy="146" rx="19" ry="14" transform="rotate(35 64 146)" fill="#d78165"/><path d="M53 117q5-23 28-34" stroke="#dfe999" stroke-width="9"/>`,
 panda:`<g fill="#45534f"><circle cx="52" cy="52" r="30"/><circle cx="148" cy="52" r="30"/></g>
   <path d="M26 114q0-77 74-77t74 77q0 58-74 58t-74-58Z" fill="#fffaed"/>
   <g fill="#4b5958"><ellipse cx="66" cy="101" rx="19" ry="27" transform="rotate(30 66 101)"/><ellipse cx="134" cy="101" rx="19" ry="27" transform="rotate(-30 134 101)"/></g>
   <path d="M70 96v1m60-1v1" stroke="#fffaed" stroke-width="9"/><path d="m89 124 11 8 11-8Z" fill="#45534f"/><path d="M100 132v8m-15 0q7 7 15 0 8 7 15 0"/><path d="M51 132h7m84 0h7" stroke="#efb8a9" stroke-width="8"/>`,
 pencil:`<g transform="rotate(40 100 100)"><rect x="76" y="9" width="48" height="142" rx="9" fill="#f3cc68"/>
   <path d="M77 39V17q0-8 9-8h29q9 0 9 8v22Z" fill="#eea5a0"/><path d="M76 33h48v15H76Z" fill="#b1c5cb"/>
   <path d="M91 51v86m18-86v86" stroke="#e2a455" stroke-width="6"/><path d="M76 141q12-12 24 0 12-12 24 0l-24 49Z" fill="#f4d6a4"/>
   <path d="m92 174 8 16 8-16Z" fill="#536357"/></g>`,
 quail:`<path d="M95 55q-3-37 22-34" stroke-width="6"/><path d="M113 21q35-20 26 9-8 12-26-9Z" fill="#536357"/>
   <path d="M79 153v21H66m48-21v21h-13" stroke="#b18359" stroke-width="6"/><path d="M48 79 18 91l32 8" fill="#e5ac63"/>
   <path d="M45 96Q30 56 70 45q40-12 49 36l40 28 22-8-12 31q-10 32-70 31-69 0-54-67Z" fill="#ba956c"/>
   <path d="M46 75q23 44 58-6-15 53-53 41Z" fill="#fff1d3" stroke="none"/><path d="M63 71v1" stroke-width="10"/>
   <path d="M90 101q-6 47 69 29-22-32-69-29Z" fill="#97795b"/><path d="m106 110 7 11m8-10 7 10m-67 4 5 4m11 8 5 4m16 4 5 4" stroke="#f4dcae"/>`,
 quill:`<path d="M53 139Q38 46 175 17q3 38-14 58l-28 8 20 5q-38 52-100 51Z" fill="#a5cfc8"/>
   <path d="M53 139 175 17Q173 48 154 70l-24 10 17 5Q113 125 53 139Z" fill="#7db8b1" stroke="none"/>
   <path d="M22 181Q69 108 151 43" stroke="#917653" stroke-width="7"/><path d="m75 102 2-32m22 10 6-35m-29 66 30-4m-5-24 22-6" stroke="#eff0d1" stroke-width="5"/>
   <path d="M38 173q35-23 63-4t65-9" stroke="#7c98bd" stroke-width="6"/>`,
 rainbow:`<path d="M29 139a71 71 0 0 1 142 0" stroke="#e88583" stroke-width="24"/>
   <path d="M41 139a59 59 0 0 1 118 0" stroke="#f3ac69" stroke-width="15"/>
   <path d="M54 139a46 46 0 0 1 92 0" stroke="#f8d975" stroke-width="14"/>
   <path d="M67 139a33 33 0 0 1 66 0" stroke="#81be97" stroke-width="14"/>
   <path d="M79 139a21 21 0 0 1 42 0" stroke="#8eb8db" stroke-width="12"/>
   <path d="M24 164q-24-7-9-30 6-8 17-4 12-32 35-2 28-4 18 25-3 11-15 11Zm152 0q24-7 9-30-6-8-17-4-12-32-35-2-28-4-18 25 3 11 15 11Z" fill="#edf4ee"/>`,
 rocket:`<g transform="rotate(32 100 100)"><path d="M81 140q-2 22 19 47 21-25 19-47Z" fill="#efa461"/>
   <path d="M92 141q-4 15 8 28 12-13 8-28" fill="#ffdf7a" stroke="none"/>
   <path d="M71 90q-38 25-24 67l35-25m47-42q38 25 24 67l-35-25" fill="#d87f73"/>
   <path d="M77 138Q40 60 100 12q60 48 23 126Z" fill="#f6e7cb"/>
   <path d="M70 53q7-23 30-41 23 18 30 41Z" fill="#e98575"/><circle cx="100" cy="87" r="19" fill="#8abfd0"/><path d="m91 88 9-9" stroke="#dfefea" stroke-width="5"/><path d="M79 140h42" stroke-width="10"/></g>`,
 seal:`<path d="M45 93q-36-14-19-47 11-23 43-17 29 4 27 49-2 63 58 54-8-22 6-38l10 31 17-10q5 23-27 38-80 37-118-10-15-21 3-50Z" fill="#a7c6d0"/>
   <path d="M46 91q47 25 21 63-31-10-21-63Z" fill="#e4eee5" stroke="none"/>
   <path d="M76 118q-10 43 26 54 11-18-3-40" fill="#91b4c3"/>
   <path d="M48 52v1m24-1v1" stroke-width="9"/><path d="m51 65 6 5 7-5Z" fill="#536357"/>
   <path d="M43 70 14 66m30 12-26 8m54-16 26-4m-27 12 25 8M51 78q6 5 13-1" stroke-width="3"/>`,
 sandwich:`<path d="m20 117 38-38 122 36v27q0 12-18 12H38q-18 0-18-12Z" fill="#d69c67"/>
   <path d="m26 116 148-2 4 15-49 2-15 12-15-11H26Z" fill="#f3c45b"/>
   <path d="M37 95q-41 19-7 26 18-16 35 0 19 15 34-3 16-12 32 3 12 12 22-2 41 8 17-23Z" fill="#8cbd74"/>
   <path d="M27 111q-13-5 2-19l61-48q10-8 20 0l61 48q15 14 2 19Z" fill="#edbf84"/>
   <path d="m46 94 54-42 54 42Z" fill="#f9e4b5" stroke="none"/><path d="M88 80h2m12-10h2m8 15h2" stroke="#c49062" stroke-width="5"/>`,
 turtle:`<path d="M43 118q-23 28 2 36h14l10-30m26 2 8 28h21q14-6-5-34" fill="#95c57e"/>
   <path d="M44 129 15 112l38-4 67-1q12-11 9-26-2-32 28-28 31 6 26 34-3 24-28 21-11 37-40 30Z" fill="#a5ce85"/>
   <path d="M163 77v1" stroke-width="10"/><path d="M160 94q8 7 18-1"/>
   <path d="M29 125q0-75 50-75 49 0 55 75Z" fill="#83af73"/>
   <path d="m59 97 8-19h24l10 19-11 18H68ZM67 78l-8-19m32 19 7-20m3 39 20-10m-62 10L38 87" fill="#b6cf7c"/>
   <path d="M28 124h106" stroke="#d8d68d" stroke-width="10"/>`,
 tent:`<path d="m19 157 59-120 56 11 48 102-38 12Z" fill="#d4a060"/>
   <path d="m19 157 59-120 66 125Z" fill="#f4ce7e"/>
   <path d="m44 158 35-80 35 82Z" fill="#627d72"/>
   <path d="m44 158 35-80-10 50Zm70 2L79 78l12 54Z" fill="#e59a71"/>
   <path d="M15 168 85 23m-15 1 81 146" stroke="#836c50" stroke-width="6"/>
   <path d="M149 93l8 17m-80 38 19 1" stroke="#f6e0ab" stroke-width="7"/>`,
 umpire:`<path d="M60 173q0-64 51-64t51 64Z" fill="#fbf3df"/><path d="M65 120 42 97V37H19v69l45 48" fill="#fff3da"/>
   <path d="M20 53V20q6-9 10 0v17q14-7 17 11l-7 20H20Z" fill="#d7a67f"/>
   <path d="M86 112l25 24 21-24" fill="#a0c4b2"/><ellipse cx="110" cy="79" rx="38" ry="41" fill="#d7a67f"/>
   <path d="M75 53q0-33 34-32t35 32Z" fill="#f8e9c5"/><ellipse cx="110" cy="55" rx="59" ry="10" fill="#fff1ce"/>
   <path d="M93 78v1m32-1v1" stroke-width="8"/><path d="M101 96q9 8 18 0M111 136v36"/>
   <path d="M128 139h19v17h-19Z" fill="#9dbdae"/>`,
 underpass:`<path d="M16 75h168v69H16Z" fill="#cbb096"/><path d="M16 95h168M16 119h168M42 76v18m116-18v18M27 96v23m146-23v23" stroke="#e4d1af"/>
   <path d="M43 144v-17q0-46 57-46t57 46v17Z" fill="#63777a"/>
   <path d="M73 138v-12q1-25 27-25t27 25v12Z" fill="#c3e5e3"/>
   <path d="m29 178 52-54h38l52 54" fill="#9aa4a3"/><path d="M100 128v6m0 12v6m0 13v11" stroke="#fff5cd" stroke-width="6"/>
   <rect x="10" y="61" width="180" height="15" rx="4" fill="#e6ca9e"/><path d="M59 53V40l19-3 8-15h27l13 16 14 2v13Z" fill="#d58975"/><path d="M76 51v1m46-1v1" stroke-width="15"/>`,
 vase:`<path d="M99 103 75 39m23 61 32-48" stroke="#6e9a64" stroke-width="6"/><path d="M89 79Q53 83 49 57q30-5 40 22Zm15 5q13-25 42-17-13 22-42 17Z" fill="#8fbc76"/>
   <path d="M75 51q-24-3-21-32l13 9 6-15 10 13 13-9q4 29-21 34Z" fill="#ea8d88"/>
   <path d="M129 61q-24-5-18-32l11 8 9-14 7 15 15-8q-1 30-24 31Z" fill="#f3bd65"/>
   <path d="M69 88h62q-23 21-4 35 25 25 0 56H73q-25-31 0-56 19-14-4-35Z" fill="#8ebccf"/>
   <path d="M65 140q35 12 70 0m-70 14q35 12 70 0" stroke="#fff2d5" stroke-width="7"/>`,
 volcano:`<path d="m13 171 43-61 23-43h42l23 43 43 61Z" fill="#998579"/>
   <path d="M57 110 79 67h42l24 45q-17 9-25-13t-11 13-15 5-10-15-27 8Z" fill="#ef8159"/>
   <path d="m66 162 14-25m31 24-4-17m34-12 15 26" stroke="#735d54" stroke-width="6"/>
   <path d="M95 72Q94 37 65 28q23-5 35 13 0-24 17-26l-5 29q20-16 32-7-33 13-35 34" fill="#f4ba56" stroke="#dd704d"/>
   <path d="M46 48v1m103 18v1m-25-47v1" stroke="#ea7950" stroke-width="10"/>`,
 watch:`<path d="M72 15h56l6 55v60l-6 55H72l-6-55V70Z" fill="#89b9b3"/><path d="M101 26v4m0 139v4" stroke-width="6"/>
   <rect x="150" y="89" width="15" height="22" rx="5" fill="#acb5b4"/><circle cx="100" cy="100" r="58" fill="#f2c57d"/><circle cx="100" cy="100" r="47" fill="#fff4d6"/>
   <path d="M100 61v5m0 68v5m-39-39h5m68 0h5M78 82l22 18 19-24" stroke-width="6"/><circle cx="100" cy="100" r="5" fill="#df8475"/>`,
 worm:`<path d="M19 135q16-2 24-35c12-45 48-42 65-2 14 33 18 7 20-15l34-2c1 69-44 93-73 50-16-24-19-41-28-15-7 22-31 36-42 19Z" fill="#edaca4"/>
   <path d="M40 110q11 1 20 10M51 82q15 4 17 15m16-25-5 25m26-7-14 14m24 6-14 24m25-23-2 34m6-44 23 13" stroke="#c67671" stroke-width="5"/>
   <circle cx="145" cy="69" r="34" fill="#f1b5ab"/><path d="M134 63v2m25-2v2" stroke-width="9"/><path d="M137 80q10 11 20-1"/>
   <path d="M26 156h145" stroke="#cda87e" stroke-width="7"/>`,
 ox:`<path d="M64 73Q9 69 20 19q11 32 58 28m58 26q55-4 44-54-11 32-58 28" fill="#f5dbad"/>
   <path d="M58 85 16 75q7 35 44 32m82-22 42-10q-7 35-44 32" fill="#b58063"/>
   <path d="M49 74q0-36 51-36t51 36l-11 64H60Z" fill="#bd805b"/>
   <path d="M80 44q20-8 40 0l-15 40v44H95V84Z" fill="#f3debd" stroke="none"/><path d="M74 92v2m52-2v2" stroke-width="10"/>
   <rect x="48" y="116" width="104" height="48" rx="23" fill="#ecb79f"/><path d="M77 132v5m46-5v5" stroke-width="8"/>
   <path d="M93 145a15 15 0 1 0 14 0" stroke="#e4af55" stroke-width="7"/>`,
 six:`<path d="M134 39C72 9 29 107 68 151c29 33 87 8 76-35-9-36-60-45-87-9" stroke-width="39"/>
   <path d="M134 39C72 9 29 107 68 151c29 33 87 8 76-35-9-36-60-45-87-9" stroke="#95bfca" stroke-width="30"/>
   <path d="M73 63q16-26 43-26" stroke="#cde9e6" stroke-width="7"/>`,
 yarn:`<path d="M91 147q15 39 45 22 31-17 48 0" stroke="#cf7993" stroke-width="8"/>
   <circle cx="92" cy="96" r="68" fill="#e597aa"/>
   <path d="M39 54q88 4 105 84M48 44q85 4 104 75M34 65q69 4 98 85M78 31q17 10 25 25m-5-26 19 29m2-25 18 45M30 118q15-40 45-43m-36 60q8-35 49-51m-40 60q14-33 52-49m-40 58q11-24 49-47M81 160l37-41m-13 39 18-25" stroke="#b46582" stroke-width="5"/>
   <path d="M50 56q36 6 67 35" stroke="#ffd1c9" stroke-width="6"/>`,
 yoghurt:`<path d="m100 96 48-72q14-13 22 0l-52 78" fill="#b4c6ce"/>
   <path d="M40 83h120l-18 90H58Z" fill="#b6a7cf"/><path d="M52 109h96l-8 38H60Z" fill="#fff0df" stroke="none"/>
   <rect x="29" y="71" width="142" height="19" rx="6" fill="#e09bb3"/>
   <path d="M46 71q2-20 25-22 33-4 22-25 42 6 40 33 18 2 20 14Z" fill="#fff6ea"/>
   <path d="M82 124q5-10 18-4 13-6 18 4-3 17-18 22-15-5-18-22Z" fill="#dc7783"/><path d="m91 111 9 8 11-9" stroke="#77a06b" stroke-width="6"/>`,
 zero:`<ellipse cx="100" cy="100" rx="48" ry="64" stroke-width="39"/><ellipse cx="100" cy="100" rx="48" ry="64" stroke="#eab076" stroke-width="30"/>
   <path d="M51 92q2-41 29-54" stroke="#ffdb9b" stroke-width="7"/>`,
 zoo:`<path d="M24 68h22v105H24Zm130 0h22v105h-22Z" fill="#d7ad74"/>
   <path d="M45 132h110v41H45Z" fill="#a3c68b"/><path d="M45 144h110M68 134v38m32-38v38m32-38v38"/>
   <path d="M75 136v-36l-9-10q-6-5 2-11l-2-8 13 4 9-5 4 13q4 6-3 13v40Z" fill="#f2c778"/><path d="M70 83v1m10 20v1m4 13v1m-5 9v1" stroke-width="5"/>
   <path d="M108 127q-17-28 10-28 17-21 31 3 20 2 5 29" fill="#a1bdcb"/><path d="M118 104v16q0 16 14 11m8-29v3"/>
   <path d="M18 34q82-27 164 0v37q-82-24-164 0Z" fill="#91c3a1"/>
   <g stroke="#344e42" stroke-width="6"><path d="M53 35h20L53 53h20"/><ellipse cx="100" cy="41" rx="10" ry="12"/><ellipse cx="136" cy="44" rx="10" ry="12"/></g>`,
};
export const PICTURE_IDS=Object.freeze(Object.keys(shapes));
export function motionFor(id){if(id==='fan')return 'fan';if(['bee','kite','leaf','insect','quill','rocket'].includes(id))return 'flutter';if(['fish','whale','octopus','duck','boat','dolphin','otter','seal','turtle'].includes(id))return 'swim';if(['ball','ring','yo-yo','orange','lemon','olive','yarn','zero'].includes(id))return 'roll';if(['car','van'].includes(id))return 'drive';if(['rabbit','frog','ant','mouse','dinosaur','quail','elf'].includes(id))return 'hop';if(['dog','cat','pig','horse','lion','tiger','goat','elephant','fox','yak','zebra','koala','panda','ox','iguana','worm','jelly'].includes(id))return 'wiggle';return 'pop';}
export function picture(id,css=''){return `<svg class="picture ${css}" data-motion="${motionFor(id)}" viewBox="0 0 200 200" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><g stroke="#536357" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none">${shapes[id]||shapes.sun}</g></svg>`;}
export function flower(i=0){return `<svg viewBox="0 0 80 100" aria-hidden="true"><path d="M40 95V41M40 80Q16 78 14 60q24-1 26 20m0-10q24-2 26-21-23 1-26 21" fill="#91b58b" stroke="#67896a" stroke-width="3"/><g fill="${['#e6a49b','#e6c36c','#b5b3cf','#9ebfae'][i%4]}">${[0,60,120,180,240,300].map(a=>`<ellipse cx="40" cy="25" rx="12" ry="19" transform="rotate(${a} 40 41)"/>`).join('')}</g><circle cx="40" cy="41" r="11" fill="#f9e7a4"/></svg>`;}
