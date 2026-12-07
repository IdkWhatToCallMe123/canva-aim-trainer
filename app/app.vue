<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>
<style>
@import url("https://fonts.googleapis.com/css2?family=Great+Vibes&family=Orbitron:wght@400..900&display=swap");

* {
  color: white;
}
button {
  font-family: "Orbitron", sans-serif;
  background-color: rgba(0, 0, 0, 0);
  corner-shape: square;
  corner-top-left-shape: bevel;
  corner-bottom-right-shape: bevel;
  border: 4px solid aqua;
  /* Try changing me! */
  border-radius: 10px;
  padding: 10px 20px;
  font-style: italic;
  font-weight: 500;
  transition: 180ms cubic-bezier(0.075, 0.82, 0.165, 1);
}

button:hover {
  padding: 10px 30px;
  background-color: rgba(0, 255, 255, 0.172);
}

button:active {
  transition: 0ms;
  background-color: transparent;
}
body {
  background-color: rgb(28, 28, 28);
}
</style>
