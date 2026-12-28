// Task 2: playlist
// Keep private state: the songs and the current position.
//
// - songs is a private array. position is a private number that starts at 0.
// - add(song) adds a song to the end of songs.
// - next() returns the song at the position and moves to the next one. After the last song it starts again. It returns undefined when the list is empty. The sign % helps.
// - The getter duration returns the seconds of all songs together.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// empty
// One
// Two
// One
// 300

interface Song {
  title: string;
  seconds: number;
}

// Write the class Playlist here.

const playlist = new Playlist();
console.log(playlist.next()?.title ?? "empty");

playlist.add({ title: "One", seconds: 100 });
playlist.add({ title: "Two", seconds: 200 });

console.log(playlist.next()?.title);
console.log(playlist.next()?.title);
console.log(playlist.next()?.title);
console.log(playlist.duration);
