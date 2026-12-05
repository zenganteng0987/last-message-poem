import { mkdirSync, writeFileSync } from "node:fs";

// One poem about the last message the writer never sent.
// No network, no reads, no other files: it writes only /output/entry.txt.
const poem = `2:14 a.m.

The cursor blinks where I stopped.
Three dots rise on your side of the screen,
then fall. Then nothing.

I typed I miss you and watched it glow,
a small lit window in a dark kitchen,
the kettle cold, the tea gone bitter.

Backspace ate it one letter at a time —
the you first, then the miss, then the I —
until the box was empty again.

The screen goes dark. The room takes it back —
fridge hum, rain on glass, and the last light
of a sentence going out like a struck match.

Somewhere you are asleep through the rain.
My thumb still hovers where Send used to be,
holding words that never learned to leave.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", poem, "utf8");
