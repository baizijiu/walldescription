const track = document.querySelector("#track");

if (track) {
  const music = document.querySelector("#music");
  const label = document.querySelector("#now-playing");

  function changeTrack() {
    const song = track.selectedOptions[0];
    const wasPlaying = !music.paused;

    const title = document.createElement("cite");
    title.textContent = song.dataset.title;
    label.replaceChildren(title, document.createElement("br"), song.dataset.credit);
    music.src = "audio/" + song.value + ".mp3";
    if (wasPlaying) music.play().catch(() => music.pause());
  }

  track.addEventListener("change", changeTrack);
  if (track.value !== "living") changeTrack();
}
