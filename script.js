document.body.classList.add("cyber-intro");

const siteLoader = document.querySelector(".site-loader");
const loaderBits = siteLoader.querySelector(".site-loader-binary");
const loaderTrack = siteLoader.querySelector(".site-loader-track");
const loaderPercent = siteLoader.querySelector(".site-loader-percent");
const loaderStartedAt = performance.now();
let loaderBitFlipTimer;
let loaderFinished = false;
let loaderFallbackTimer;
let loaderCurrentPercent = 1;
let portraitIntroStarted = false;
let portraitIntroFallbackTimer;

for (let index = 0; index < 100; index += 1) {
  const bit = document.createElement("span");
  bit.textContent = Math.random() < 0.5 ? "0" : "1";
  bit.style.setProperty("--bit-top", `${Math.random() * 100}%`);
  bit.style.setProperty("--bit-left", `${Math.random() * 100}%`);
  bit.style.setProperty("--bit-size", `${12 + Math.floor(Math.random() * 13)}px`);
  bit.style.setProperty("--bit-duration", `${3 + Math.random() * 4}s`);
  bit.style.setProperty("--bit-delay", `${Math.random() * -7}s`);
  bit.style.setProperty("--bit-travel", Math.random() < 0.5 ? "-18vh" : "18vh");
  bit.style.setProperty("--bit-rotation", Math.random() < 0.5 ? "-180deg" : "180deg");
  bit.style.setProperty("--bit-blur", `${0.5 + Math.random() * 1.5}px`);
  loaderBits.appendChild(bit);
}

loaderBitFlipTimer = window.setInterval(() => {
  loaderBits.querySelectorAll("span").forEach((bit) => {
    if (Math.random() < 0.5) bit.textContent = bit.textContent === "0" ? "1" : "0";
  });
}, 180);

function updateLoaderProgress(timestamp) {
  const progress = Math.min((timestamp - loaderStartedAt) / 3000, 1);
  const easedProgress = progress * progress * (3 - 2 * progress);
  const percent = Math.max(1, Math.floor(1 + progress * 99));

  loaderTrack.style.setProperty("--loader-progress", String(easedProgress));
  if (percent !== loaderCurrentPercent) {
    loaderCurrentPercent = percent;
    loaderPercent.textContent = String(percent);
    loaderTrack.setAttribute("aria-valuenow", String(percent));
  }

  if (progress === 1) stagePortraitAtTop();
  if (progress < 1) window.requestAnimationFrame(updateLoaderProgress);
}
window.requestAnimationFrame(updateLoaderProgress);

function stagePortraitAtTop() {
  if (portraitIntroStarted || portrait.classList.contains("badge-staged")) return;
  portrait.style.setProperty("--badge-rest-top", window.getComputedStyle(portrait).top);
  portrait.style.setProperty("--badge-stage-top", window.getComputedStyle(portrait).top);
  portrait.classList.add("badge-staged");
}

function finishSiteLoader() {
  if (loaderFinished) return;
  loaderFinished = true;
  window.clearTimeout(loaderFallbackTimer);
  const remainingTime = Math.max(0, 3000 - (performance.now() - loaderStartedAt));
  window.setTimeout(() => {
    stagePortraitAtTop();
    window.clearInterval(loaderBitFlipTimer);
    siteLoader.classList.add("is-hidden");
    siteLoader.setAttribute("aria-hidden", "true");
    startPortraitIntro();
  }, remainingTime);
}

function startPortraitIntro() {
  if (portraitIntroStarted) return;
  portraitIntroStarted = true;
  window.clearTimeout(portraitIntroFallbackTimer);
  portrait.classList.remove("badge-staged");
  portrait.classList.add("photo-snapped");
  animateIntroLanyard();
}

siteLoader.addEventListener("transitionend", (event) => {
  if (event.target === siteLoader && event.propertyName === "opacity" && siteLoader.classList.contains("is-hidden")) {
    startPortraitIntro();
  }
});

window.addEventListener("load", finishSiteLoader, { once: true });
loaderFallbackTimer = window.setTimeout(finishSiteLoader, 8000);

const reveals = document.querySelectorAll(".reveal");
const portrait = document.querySelector(".portrait-card");
const portraitMatrix = document.querySelector(".portrait-matrix");

for (let index = 0; index < 80; index += 1) {
  const bit = document.createElement("span");
  bit.textContent = Math.random() < 0.5 ? "0" : "1";
  bit.style.setProperty("--cell-delay", `${Math.random() * 0.35}s`);
  portraitMatrix.appendChild(bit);
}

const binaryRain = document.querySelector(".binary-rain");
const binaryPatterns = ["101010", "0101"];
const isCompactViewport = window.matchMedia("(max-width: 600px)").matches;
const streamsPerSide = isCompactViewport ? 10 : 50;
const binaryStreamCount = streamsPerSide * 2;
function shuffledDirections() {
  const directions = Array.from(
    { length: streamsPerSide },
    (_, index) => index < streamsPerSide / 2 ? "up" : "down"
  );
  for (let index = directions.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [directions[index], directions[swapIndex]] = [directions[swapIndex], directions[index]];
  }
  return directions;
}
const directionsBySide = [shuffledDirections(), shuffledDirections()];
for (let index = 0; index < binaryStreamCount; index += 1) {
  const digit = document.createElement("span");
  const sideIndex = index % 2;
  const side = sideIndex === 0 ? "left" : "right";
  const streamIndex = Math.floor(index / 2);
  const direction = directionsBySide[sideIndex][streamIndex];
  const column = streamIndex % 12;
  digit.classList.add(`binary-${side}`);
  digit.classList.add(`binary-${direction}`);
  digit.textContent = binaryPatterns[Math.floor(Math.random() * binaryPatterns.length)];
  digit.style.setProperty("--edge-offset", `${column * 0.55 + Math.random() * 0.4}vw`);
  digit.style.setProperty("--delay", `${Math.random() * -30}s`);
  digit.style.setProperty("--duration", `${16 + Math.random() * 14}s`);
  digit.style.setProperty("--size", `${12 + Math.floor(Math.random() * 4) * 2}px`);
  binaryRain.appendChild(digit);
}

function leaveBinaryAfterimages() {
  binaryRain.querySelectorAll("span:not(.binary-afterimage)").forEach((digit) => {
    const bounds = digit.getBoundingClientRect();
    if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;

    const style = window.getComputedStyle(digit);
    if (Number.parseFloat(style.opacity) < 0.1) return;

    const afterimage = document.createElement("span");
    afterimage.className = "binary-afterimage";
    afterimage.textContent = digit.textContent;
    afterimage.style.left = `${bounds.left}px`;
    afterimage.style.top = `${bounds.top}px`;
    afterimage.style.setProperty("--size", style.fontSize);
    afterimage.addEventListener("animationend", () => afterimage.remove(), { once: true });
    binaryRain.appendChild(afterimage);
  });
}
window.setInterval(leaveBinaryAfterimages, isCompactViewport ? 1200 : 500);

const pacmanBackground = document.querySelector(".pacman-background");
const pacmanCharacter = pacmanBackground.querySelector(".pacman-character");
const pacmanGhosts = Array.from(pacmanBackground.querySelectorAll(".pacman-ghost"));
const pacmanPelletsContainer = pacmanBackground.querySelector(".pacman-pellets");
const pacmanBlocksContainer = pacmanBackground.querySelector(".pacman-blocks");
const pacmanPursuitLinesContainer = pacmanBackground.querySelector(".pacman-pursuit-lines");
const pacmanGameOver = document.querySelector(".pacman-game-over");
const pacmanDeath = document.querySelector(".pacman-death");
const chaseActors = [
  { element: pacmanCharacter, x: -72, y: 0, targetX: 0, targetY: 0, speed: 34, size: 48, hitRadius: 22, escapeUntil: 0, roamUntil: 0, spawnX: 0.10, spawnY: 0.72 },
  ...pacmanGhosts.map((element, index) => ({
    element,
    x: -120 - index * 70,
    y: 0,
    targetX: 0,
    targetY: 0,
    speed: 62 + index * 3,
    size: 46,
    hitRadius: 21,
    pursuitAngle: (Math.PI * 2 * index) / pacmanGhosts.length,
    targetUpdateAt: 0,
    chaseUntil: 0,
    roamUntil: 0,
    chaseMode: true,
    spawnX: [0.88, 0.88, 0.12, 0.52][index],
    spawnY: [0.10, 0.82, 0.10, 0.52][index]
  }))
];
let chasePreviousTime = performance.now();
let pacmanCaught = false;
const pacmanActor = chaseActors[0];
const ghostActors = chaseActors.slice(1);
const pacmanPellets = [];
const pacmanBlocks = [];
const pacmanPursuitLines = pacmanGhosts.map((ghost, index) => {
  const line = document.createElement("span");
  line.className = "pacman-pursuit-line";
  line.style.setProperty("--ghost-color", getComputedStyle(ghost).getPropertyValue("--ghost-color"));
  pacmanPursuitLinesContainer.appendChild(line);
  return { element: line, ghostIndex: index };
});

function randomPelletPosition(pellet) {
  pellet.x = 24 + Math.random() * Math.max(24, window.innerWidth - 48);
  pellet.y = 24 + Math.random() * Math.max(24, window.innerHeight - 48);
  pellet.element.style.transform = `translate3d(${pellet.x}px, ${pellet.y}px, 0)`;
}

for (let index = 0; index < 24; index += 1) {
  const element = document.createElement("span");
  element.className = "pacman-pellet";
  element.setAttribute("aria-hidden", "true");
  pacmanPelletsContainer.appendChild(element);

  const pellet = { element, x: 0, y: 0, active: true, respawnAt: 0 };
  randomPelletPosition(pellet);
  pacmanPellets.push(pellet);
}

function randomBlockPosition(block) {
  block.x = 24 + Math.random() * Math.max(24, window.innerWidth - block.width - 48);
  block.y = 24 + Math.random() * Math.max(24, window.innerHeight - block.height - 48);
  block.element.style.transform = `translate3d(${block.x}px, ${block.y}px, 0)`;
}

function blocksOverlap(first, second, padding = 0) {
  return (
    first.x < second.x + second.width + padding &&
    first.x + first.width + padding > second.x &&
    first.y < second.y + second.height + padding &&
    first.y + first.height + padding > second.y
  );
}

function hasSafeMazeCorridor(block) {
  return pacmanBlocks.every((otherBlock) => {
    const horizontalOverlap = block.x < otherBlock.x + otherBlock.width &&
      block.x + block.width > otherBlock.x;
    const verticalOverlap = block.y < otherBlock.y + otherBlock.height &&
      block.y + block.height > otherBlock.y;

    if (horizontalOverlap) {
      const verticalGap = Math.max(
        block.y - (otherBlock.y + otherBlock.height),
        otherBlock.y - (block.y + block.height)
      );
      if (verticalGap >= 0 && verticalGap < 64) return false;
    }

    if (verticalOverlap) {
      const horizontalGap = Math.max(
        block.x - (otherBlock.x + otherBlock.width),
        otherBlock.x - (block.x + block.width)
      );
      if (horizontalGap >= 0 && horizontalGap < 64) return false;
    }

    return true;
  });
}

const mazeTemplates = [
  [
    [0.04, 0.10, 0.22, 0.035], [0.34, 0.10, 0.22, 0.035],
    [0.64, 0.10, 0.22, 0.035], [0.12, 0.24, 0.035, 0.18],
    [0.34, 0.24, 0.22, 0.035], [0.63, 0.24, 0.035, 0.18],
    [0.76, 0.24, 0.16, 0.035], [0.04, 0.46, 0.22, 0.035],
    [0.34, 0.42, 0.035, 0.18], [0.48, 0.46, 0.22, 0.035],
    [0.77, 0.42, 0.035, 0.18], [0.12, 0.68, 0.035, 0.18],
    [0.28, 0.68, 0.22, 0.035], [0.58, 0.68, 0.035, 0.18],
    [0.72, 0.68, 0.20, 0.035]
  ],
  [
    [0.04, 0.14, 0.20, 0.035], [0.30, 0.14, 0.035, 0.18],
    [0.42, 0.14, 0.20, 0.035], [0.70, 0.14, 0.035, 0.18],
    [0.78, 0.14, 0.18, 0.035], [0.10, 0.36, 0.20, 0.035],
    [0.38, 0.34, 0.035, 0.18], [0.52, 0.36, 0.20, 0.035],
    [0.79, 0.34, 0.035, 0.18], [0.04, 0.58, 0.035, 0.18],
    [0.18, 0.58, 0.20, 0.035], [0.46, 0.58, 0.035, 0.18],
    [0.58, 0.58, 0.20, 0.035], [0.84, 0.58, 0.035, 0.18],
    [0.18, 0.82, 0.22, 0.035], [0.50, 0.82, 0.22, 0.035]
  ]
];
const selectedMaze = mazeTemplates[Math.floor(Math.random() * mazeTemplates.length)];

selectedMaze.forEach((mazeWall) => {
  const element = document.createElement("span");
  element.className = "pacman-block";
  element.setAttribute("aria-hidden", "true");
  const [normalizedX, normalizedY, normalizedWidth, normalizedHeight] = mazeWall;
  const width = normalizedWidth * window.innerWidth < 64
    ? 8
    : Math.max(48, normalizedWidth * window.innerWidth);
  const height = normalizedHeight * window.innerHeight < 64
    ? 8
    : Math.max(48, normalizedHeight * window.innerHeight);
  const block = {
    element,
    x: normalizedX * window.innerWidth,
    y: normalizedY * window.innerHeight,
    width,
    height
  };
  element.style.setProperty("--block-width", `${width}px`);
  element.style.setProperty("--block-height", `${height}px`);
  element.style.transform = `translate3d(${block.x}px, ${block.y}px, 0)`;
  pacmanBlocksContainer.appendChild(element);
  pacmanBlocks.push(block);
});

function clampActorPosition(actor) {
  actor.x = Math.max(0, Math.min(window.innerWidth - actor.size, actor.x));
  actor.y = Math.max(0, Math.min(window.innerHeight - actor.size, actor.y));
}

function clampActorTarget(actor) {
  actor.targetX = Math.max(0, Math.min(window.innerWidth - actor.size, actor.targetX));
  actor.targetY = Math.max(0, Math.min(window.innerHeight - actor.size, actor.targetY));
}

function actorHitsBlock(actor, nextX = actor.x, nextY = actor.y) {
  const actorBounds = {
    x: nextX,
    y: nextY,
    width: actor.size,
    height: actor.size
  };
  return pacmanBlocks.some((block) => blocksOverlap(actorBounds, block, 8));
}

const mazeGrid = {
  cellSize: 64,
  columns: Math.ceil(window.innerWidth / 64),
  rows: Math.ceil(window.innerHeight / 64)
};

function gridCellForPoint(x, y) {
  return {
    column: Math.max(0, Math.min(mazeGrid.columns - 1, Math.floor(x / mazeGrid.cellSize))),
    row: Math.max(0, Math.min(mazeGrid.rows - 1, Math.floor(y / mazeGrid.cellSize)))
  };
}

function gridCellCenter(column, row) {
  return {
    x: Math.min(window.innerWidth - 48, column * mazeGrid.cellSize + (mazeGrid.cellSize - 48) / 2),
    y: Math.min(window.innerHeight - 48, row * mazeGrid.cellSize + (mazeGrid.cellSize - 48) / 2)
  };
}

function gridCellIsWalkable(column, row) {
  const center = gridCellCenter(column, row);
  return !actorHitsBlock({ size: 48 }, center.x, center.y);
}

function gridIndex(column, row) {
  return row * mazeGrid.columns + column;
}

function nearestWalkableCell(x, y) {
  const origin = gridCellForPoint(x, y);
  const candidates = [];

  for (let row = 0; row < mazeGrid.rows; row += 1) {
    for (let column = 0; column < mazeGrid.columns; column += 1) {
      if (!gridCellIsWalkable(column, row)) continue;
      candidates.push({
        column,
        row,
        distance: Math.hypot(column - origin.column, row - origin.row)
      });
    }
  }

  candidates.sort((first, second) => first.distance - second.distance);
  return candidates[0] || origin;
}

function findNextGridStep(actor, targetX, targetY) {
  const start = gridCellForPoint(actor.x + actor.size / 2, actor.y + actor.size / 2);
  const target = nearestWalkableCell(targetX, targetY);
  const startIndex = gridIndex(start.column, start.row);
  const targetIndex = gridIndex(target.column, target.row);

  if (!gridCellIsWalkable(start.column, start.row)) {
    const safeStart = nearestWalkableCell(actor.x, actor.y);
    actor.x = gridCellCenter(safeStart.column, safeStart.row).x;
    actor.y = gridCellCenter(safeStart.column, safeStart.row).y;
  }

  const queue = [startIndex];
  const visited = new Set([startIndex]);
  const previous = new Map();
  const directions = [
    [1, 0], [-1, 0], [0, 1], [0, -1]
  ];

  while (queue.length > 0) {
    const currentIndex = queue.shift();
    if (currentIndex === targetIndex) break;
    const currentColumn = currentIndex % mazeGrid.columns;
    const currentRow = Math.floor(currentIndex / mazeGrid.columns);

    directions.forEach(([columnOffset, rowOffset]) => {
      const column = currentColumn + columnOffset;
      const row = currentRow + rowOffset;
      if (column < 0 || row < 0 || column >= mazeGrid.columns || row >= mazeGrid.rows) return;
      if (!gridCellIsWalkable(column, row)) return;
      const nextIndex = gridIndex(column, row);
      if (visited.has(nextIndex)) return;
      visited.add(nextIndex);
      previous.set(nextIndex, currentIndex);
      queue.push(nextIndex);
    });
  }

  if (!visited.has(targetIndex)) return null;

  let stepIndex = targetIndex;
  while (previous.has(stepIndex) && previous.get(stepIndex) !== startIndex) {
    stepIndex = previous.get(stepIndex);
  }

  if (stepIndex === startIndex) return null;
  return gridCellCenter(stepIndex % mazeGrid.columns, Math.floor(stepIndex / mazeGrid.columns));
}

function findReachableFallbackTarget(actor) {
  const origin = gridCellForPoint(actor.x + actor.size / 2, actor.y + actor.size / 2);
  const candidates = [];

  for (let row = 0; row < mazeGrid.rows; row += 1) {
    for (let column = 0; column < mazeGrid.columns; column += 1) {
      if (!gridCellIsWalkable(column, row)) continue;
      const center = gridCellCenter(column, row);
      candidates.push({
        x: center.x,
        y: center.y,
        distance: Math.hypot(column - origin.column, row - origin.row)
      });
    }
  }

  candidates.sort((first, second) => second.distance - first.distance);
  return candidates[0] || { x: actor.x, y: actor.y };
}

function findRandomWanderTarget(actor) {
  const candidates = [];

  for (let row = 0; row < mazeGrid.rows; row += 1) {
    for (let column = 0; column < mazeGrid.columns; column += 1) {
      if (!gridCellIsWalkable(column, row)) continue;
      const center = gridCellCenter(column, row);
      const distance = Math.hypot(actor.x - center.x, actor.y - center.y);
      if (distance < 90) continue;
      candidates.push(center);
    }
  }

  if (candidates.length === 0) return findReachableFallbackTarget(actor);
  return candidates[Math.floor(Math.random() * candidates.length)];
}

function findFallbackWaypoint(actor) {
  const start = gridCellForPoint(actor.x + actor.size / 2, actor.y + actor.size / 2);
  const candidates = [
    [1, 0], [-1, 0], [0, 1], [0, -1]
  ].map(([columnOffset, rowOffset]) => {
    const column = start.column + columnOffset;
    const row = start.row + rowOffset;
    if (column < 0 || row < 0 || column >= mazeGrid.columns || row >= mazeGrid.rows) return null;
    if (!gridCellIsWalkable(column, row)) return null;
    const center = gridCellCenter(column, row);
    return {
      ...center,
      distance: Math.hypot(center.x - actor.targetX, center.y - actor.targetY)
    };
  }).filter(Boolean);

  candidates.sort((first, second) => first.distance - second.distance);
  return candidates[0] || null;
}

function findUnblockedPursuitWaypoint(actor, targetX, targetY) {
  const directDistance = Math.hypot(targetX - actor.x, targetY - actor.y);
  if (directDistance < 1) return null;

  const directionX = (targetX - actor.x) / directDistance;
  const directionY = (targetY - actor.y) / directDistance;
  const candidates = [
    { x: actor.x + directionX * 64, y: actor.y + directionY * 64 },
    { x: actor.x + directionX * 64, y: actor.y },
    { x: actor.x, y: actor.y + directionY * 64 },
    { x: actor.x - directionY * 64, y: actor.y + directionX * 64 },
    { x: actor.x + directionY * 64, y: actor.y - directionX * 64 }
  ];

  return candidates.find((candidate) => {
    const centerX = candidate.x + actor.size / 2;
    const centerY = candidate.y + actor.size / 2;
    return centerX >= 0 && centerY >= 0 &&
      centerX <= window.innerWidth && centerY <= window.innerHeight &&
      !actorHitsBlock(actor, candidate.x, candidate.y);
  }) || null;
}

pacmanPellets.forEach((pellet) => {
  let attempts = 0;
  do {
    randomPelletPosition(pellet);
    attempts += 1;
  } while (attempts < 40 && actorHitsBlock({ size: 8 }, pellet.x, pellet.y));
});

function nearestGhostDistance() {
  return Math.min(...ghostActors.map((ghost) => Math.hypot(pacmanActor.x - ghost.x, pacmanActor.y - ghost.y)));
}

function ghostCanSeePacman(ghost) {
  const ghostCenterX = ghost.x + ghost.size / 2;
  const ghostCenterY = ghost.y + ghost.size / 2;
  const pacmanCenterX = pacmanActor.x + pacmanActor.size / 2;
  const pacmanCenterY = pacmanActor.y + pacmanActor.size / 2;
  const alignedHorizontally = Math.abs(ghostCenterY - pacmanCenterY) < mazeGrid.cellSize / 2;
  const alignedVertically = Math.abs(ghostCenterX - pacmanCenterX) < mazeGrid.cellSize / 2;
  if (!alignedHorizontally && !alignedVertically) return false;

  const startX = Math.min(ghostCenterX, pacmanCenterX);
  const endX = Math.max(ghostCenterX, pacmanCenterX);
  const startY = Math.min(ghostCenterY, pacmanCenterY);
  const endY = Math.max(ghostCenterY, pacmanCenterY);

  return !pacmanBlocks.some((block) =>
    alignedHorizontally
      ? block.x < endX && block.x + block.width > startX &&
        block.y < ghostCenterY + 12 && block.y + block.height > ghostCenterY - 12
      : block.y < endY && block.y + block.height > startY &&
        block.x < ghostCenterX + 12 && block.x + block.width > ghostCenterX - 12
  );
}

function setPacmanEscapeTarget() {
  let nearestGhost = ghostActors[0];
  let nearestDistance = Number.POSITIVE_INFINITY;

  ghostActors.forEach((ghost) => {
    const distance = Math.hypot(pacmanActor.x - ghost.x, pacmanActor.y - ghost.y);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestGhost = ghost;
    }
  });

  const awayX = pacmanActor.x - nearestGhost.x;
  const awayY = pacmanActor.y - nearestGhost.y;
  const awayDistance = Math.hypot(awayX, awayY) || 1;
  const escapeDistance = 130 + Math.random() * 90;
  pacmanActor.targetX = pacmanActor.x + (awayX / awayDistance) * escapeDistance;
  pacmanActor.targetY = pacmanActor.y + (awayY / awayDistance) * escapeDistance * 0.7;
  clampActorTarget(pacmanActor);
}

function choosePacmanTarget(timestamp) {
  if (timestamp < pacmanActor.roamUntil) return;

  const activePellets = pacmanPellets.filter((pellet) => pellet.active);
  if (activePellets.length === 0) return;

  const nearestPellet = activePellets
    .map((pellet) => ({
      pellet,
      distance: Math.hypot(pacmanActor.x - pellet.x, pacmanActor.y - pellet.y)
    }))
    .sort((first, second) => first.distance - second.distance)[0];

  const roamChance = Math.random();
  if (roamChance < 0.42) {
    const fallback = findReachableFallbackTarget(pacmanActor);
    pacmanActor.targetX = fallback.x;
    pacmanActor.targetY = fallback.y;
  } else {
    pacmanActor.targetX = nearestPellet.pellet.x;
    pacmanActor.targetY = nearestPellet.pellet.y;
  }

  pacmanActor.roamUntil = timestamp + 900 + Math.random() * 1400;
}

function updateGhostTarget(ghost, timestamp) {
  if (ghost.chaseMode && timestamp >= ghost.chaseUntil) {
    ghost.chaseMode = false;
    ghost.roamUntil = timestamp + 5000;
  } else if (!ghost.chaseMode && timestamp >= ghost.roamUntil) {
    ghost.chaseMode = true;
    ghost.chaseUntil = timestamp + 10000;
  }

  if (!ghost.chaseMode) {
    if (timestamp < ghost.targetUpdateAt) return;
    const roamTarget = findRandomWanderTarget(ghost);
    ghost.targetX = roamTarget.x;
    ghost.targetY = roamTarget.y;
    ghost.targetUpdateAt = timestamp + 900 + Math.random() * 1100;
    clampActorTarget(ghost);
    return;
  }

  const ghostIndex = ghostActors.indexOf(ghost);
  const pursuitOffsets = [
    [0, 0],
    [52, -36],
    [-52, 36],
    [36, 52]
  ];
  const [offsetX, offsetY] = pursuitOffsets[ghostIndex];
  ghost.targetX = pacmanActor.x + offsetX;
  ghost.targetY = pacmanActor.y + offsetY;
  ghost.targetUpdateAt = timestamp + 80 + ghostIndex * 20;
  clampActorTarget(ghost);
}

function moveChaseActor(actor, elapsedSeconds, timestamp) {
  if (actor !== pacmanActor && actor.chaseMode) {
    actor.waypoint = {
      x: actor.targetX,
      y: actor.targetY
    };
  }

  if (timestamp >= actor.pathUpdateAt || !actor.waypoint) {
    if (actor !== pacmanActor && actor.chaseMode) {
      actor.waypoint = {
        x: actor.targetX,
        y: actor.targetY
      };
    } else {
      actor.waypoint = findNextGridStep(actor, actor.targetX, actor.targetY);
    }
    actor.pathUpdateAt = timestamp + 220;
  }

  if (!actor.waypoint) {
    const fallback = findReachableFallbackTarget(actor);
    actor.targetX = fallback.x;
    actor.targetY = fallback.y;
    actor.waypoint = findNextGridStep(actor, actor.targetX, actor.targetY);
    if (!actor.waypoint) actor.waypoint = findFallbackWaypoint(actor);
    if (!actor.waypoint && actor !== pacmanActor) {
      actor.waypoint = findUnblockedPursuitWaypoint(actor, pacmanActor.x, pacmanActor.y);
    }
    actor.pathUpdateAt = timestamp + 220;
    if (!actor.waypoint) return;
  }
  const deltaX = actor.waypoint.x - actor.x;
  const deltaY = actor.waypoint.y - actor.y;
  const distance = Math.hypot(deltaX, deltaY);

  if (distance < 4) {
    actor.waypoint = null;
    actor.pathUpdateAt = 0;
    return;
  }

  const step = actor.speed * elapsedSeconds;
  actor.x += (deltaX / distance) * Math.min(step, distance);
  actor.y += (deltaY / distance) * Math.min(step, distance);
  if (actorHitsBlock(actor, actor.x, actor.y)) {
    actor.x -= (deltaX / distance) * Math.min(step, distance);
    actor.y -= (deltaY / distance) * Math.min(step, distance);
    actor.waypoint = null;
    actor.pathUpdateAt = 0;
    return;
  }
  clampActorPosition(actor);
  actor.direction = Math.abs(deltaX) > Math.abs(deltaY)
    ? (deltaX < 0 ? "left" : "right")
    : (deltaY < 0 ? "up" : "down");
  const rotations = { right: 0, down: 90, left: 180, up: -90 };
  const rotation = actor === pacmanActor ? ` rotate(${rotations[actor.direction]}deg)` : "";
  actor.element.style.transform = `translate3d(${actor.x}px, ${actor.y}px, 0)${rotation}`;
}

function keepPacmanSafe() {
  ghostActors.forEach((ghost) => {
    const deltaX = ghost.x - pacmanActor.x;
    const deltaY = ghost.y - pacmanActor.y;
    const distance = Math.hypot(deltaX, deltaY);
    const safeDistance = pacmanActor.hitRadius + ghost.hitRadius + 24;

    if (distance >= safeDistance) return;

    const pushDistance = safeDistance - distance;
    const directionX = distance ? deltaX / distance : 1;
    const directionY = distance ? deltaY / distance : 0;
    ghost.x += directionX * pushDistance;
    ghost.y += directionY * pushDistance;
    clampActorPosition(ghost);
    ghost.targetUpdateAt = 0;
  });
}

function respawnPacman() {
  const walkableCells = [];
  for (let row = 0; row < mazeGrid.rows; row += 1) {
    for (let column = 0; column < mazeGrid.columns; column += 1) {
      if (!gridCellIsWalkable(column, row)) continue;
      const position = gridCellCenter(column, row);
      const isSafe = ghostActors.every((ghost) =>
        Math.hypot(position.x - ghost.x, position.y - ghost.y) > 240
      );
      if (isSafe) walkableCells.push(position);
    }
  }

  const spawn = walkableCells[Math.floor(Math.random() * walkableCells.length)] ||
    gridCellCenter(0, 0);
  pacmanActor.x = spawn.x;
  pacmanActor.y = spawn.y;
  pacmanActor.targetX = spawn.x;
  pacmanActor.targetY = spawn.y;
  pacmanActor.waypoint = null;
  pacmanActor.pathUpdateAt = 0;
  pacmanActor.escapeUntil = 0;
  pacmanActor.roamUntil = 0;
  pacmanActor.element.style.transform = `translate3d(${spawn.x}px, ${spawn.y}px, 0)`;
}

function catchPacman() {
  if (pacmanCaught) return;
  pacmanCaught = true;
  pacmanGameOver.classList.add("is-visible");
  pacmanGameOver.setAttribute("aria-hidden", "false");
  pacmanDeath.style.left = `${pacmanActor.x}px`;
  pacmanDeath.style.top = `${pacmanActor.y}px`;
  pacmanDeath.classList.remove("is-visible");
  void pacmanDeath.offsetWidth;
  pacmanDeath.classList.add("is-visible");
  pacmanActor.element.style.opacity = "0";

  window.setTimeout(() => {
    respawnPacman();
    pacmanActor.element.style.opacity = "1";
    pacmanDeath.classList.remove("is-visible");
    pacmanGameOver.classList.remove("is-visible");
    pacmanGameOver.setAttribute("aria-hidden", "true");
    pacmanCaught = false;
  }, 1250);
}

function pacmanWasCaught() {
  const catchDistance = pacmanActor.hitRadius + 21;
  return ghostActors.some((ghost) =>
    Math.hypot(pacmanActor.x - ghost.x, pacmanActor.y - ghost.y) < catchDistance
  );
}

function updatePacmanPellets(timestamp) {
  pacmanPellets.forEach((pellet) => {
    if (!pellet.active) {
      if (timestamp < pellet.respawnAt) return;
      pellet.active = true;
      pellet.element.hidden = false;
      randomPelletPosition(pellet);
      return;
    }

    const distance = Math.hypot(
      pacmanActor.x + pacmanActor.size / 2 - pellet.x,
      pacmanActor.y + pacmanActor.size / 2 - pellet.y
    );

    if (distance > 30) return;
    pellet.active = false;
    pellet.respawnAt = timestamp + 1200 + Math.random() * 2800;
    pellet.element.hidden = true;
  });
}

function updatePacmanPursuitLines() {
  pacmanPursuitLines.forEach(({ element, ghostIndex }) => {
    const ghost = ghostActors[ghostIndex];
    const visible = ghost.chaseMode && !pacmanCaught;
    element.hidden = !visible;
    if (!visible) return;

    const path = findPursuitPath(ghost);
    element.replaceChildren();
    path.slice(0, -1).forEach((point, index) => {
      const nextPoint = path[index + 1];
      const deltaX = nextPoint.x - point.x;
      const deltaY = nextPoint.y - point.y;
      const segment = document.createElement("span");
      segment.className = "pacman-pursuit-segment";
      segment.style.setProperty("--segment-x", `${point.x}px`);
      segment.style.setProperty("--segment-y", `${point.y}px`);
      segment.style.setProperty("--segment-length", `${Math.hypot(deltaX, deltaY)}px`);
      segment.style.setProperty("--segment-angle", `${Math.atan2(deltaY, deltaX)}rad`);
      element.appendChild(segment);
    });
  });
}

function findPursuitPath(actor) {
  const start = gridCellForPoint(actor.x + actor.size / 2, actor.y + actor.size / 2);
  const target = nearestWalkableCell(pacmanActor.x, pacmanActor.y);
  const startIndex = gridIndex(start.column, start.row);
  const targetIndex = gridIndex(target.column, target.row);
  const queue = [startIndex];
  const visited = new Set([startIndex]);
  const previous = new Map();
  const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  while (queue.length > 0) {
    const currentIndex = queue.shift();
    if (currentIndex === targetIndex) break;
    const currentColumn = currentIndex % mazeGrid.columns;
    const currentRow = Math.floor(currentIndex / mazeGrid.columns);

    directions.forEach(([columnOffset, rowOffset]) => {
      const column = currentColumn + columnOffset;
      const row = currentRow + rowOffset;
      if (column < 0 || row < 0 || column >= mazeGrid.columns || row >= mazeGrid.rows) return;
      if (!gridCellIsWalkable(column, row)) return;
      const nextIndex = gridIndex(column, row);
      if (visited.has(nextIndex)) return;
      visited.add(nextIndex);
      previous.set(nextIndex, currentIndex);
      queue.push(nextIndex);
    });
  }

  if (!visited.has(targetIndex)) {
    return [
      { x: actor.x + actor.size / 2, y: actor.y + actor.size / 2 },
      { x: pacmanActor.x + pacmanActor.size / 2, y: pacmanActor.y + pacmanActor.size / 2 }
    ];
  }

  const pathIndexes = [];
  let currentIndex = targetIndex;
  while (currentIndex !== undefined) {
    pathIndexes.unshift(currentIndex);
    if (currentIndex === startIndex) break;
    currentIndex = previous.get(currentIndex);
  }

  return pathIndexes.map((index) => {
    const center = gridCellCenter(index % mazeGrid.columns, Math.floor(index / mazeGrid.columns));
    return { x: center.x + 24, y: center.y + 24 };
  });
}

function animatePacmanChase(timestamp) {
  const elapsedSeconds = Math.min((timestamp - chasePreviousTime) / 1000, 0.05);
  chasePreviousTime = timestamp;

  if (pacmanCaught) {
    window.requestAnimationFrame(animatePacmanChase);
    return;
  }

  if (nearestGhostDistance() < 145 && timestamp >= pacmanActor.escapeUntil) {
    setPacmanEscapeTarget();
    pacmanActor.escapeUntil = timestamp + 1200 + Math.random() * 800;
    pacmanActor.roamUntil = pacmanActor.escapeUntil;
  } else {
    choosePacmanTarget(timestamp);
  }
  moveChaseActor(pacmanActor, elapsedSeconds, timestamp);

  ghostActors.forEach((ghost) => {
    updateGhostTarget(ghost, timestamp);
    moveChaseActor(ghost, elapsedSeconds, timestamp);
  });
  keepPacmanSafe();
  updatePacmanPellets(timestamp);
  updatePacmanPursuitLines();
  if (pacmanWasCaught()) catchPacman();

  window.requestAnimationFrame(animatePacmanChase);
}

chaseActors.forEach((actor) => {
  const spawn = nearestWalkableCell(actor.spawnX * window.innerWidth, actor.spawnY * window.innerHeight);
  const spawnPosition = gridCellCenter(spawn.column, spawn.row);
  actor.x = spawnPosition.x;
  actor.y = spawnPosition.y;
  actor.targetX = actor.x;
  actor.targetY = actor.y;
  actor.waypoint = null;
  actor.pathUpdateAt = 0;
  actor.element.style.transform = `translate3d(${actor.x}px, ${actor.y}px, 0)`;
});

ghostActors.forEach((ghost, index) => {
  ghost.chaseUntil = performance.now() + 10000 + index * 850;
  ghost.roamUntil = ghost.chaseUntil + 5000;
});
window.requestAnimationFrame(animatePacmanChase);

reveals.forEach((element) => {
  const delay = element.dataset.delay;
  if (delay) element.style.setProperty("--delay", `${delay}ms`);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach((element) => revealObserver.observe(element));

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", (event) => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    if (link.hash === "#who-am-i") {
      event.preventDefault();
      returnFocus = link;
      enterAboutPage();
    }
  });
});

document.addEventListener("click", (event) => {
  const target = event.target.closest("a, button, .vision-card, .dimension");
  if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  target.classList.remove("press-feedback");
  requestAnimationFrame(() => target.classList.add("press-feedback"));
  window.setTimeout(() => target.classList.remove("press-feedback"), 520);
});

const dimensionCards = Array.from(document.querySelectorAll(".dimension"));
const aboutSection = document.querySelector("#who-am-i");
const aboutPage = document.querySelector("#about-page");
const aboutPageBackdrop = aboutPage.querySelector(".about-page-backdrop");
const aboutPageTitle = aboutPage.querySelector("#about-page-title");
const aboutPageName = aboutPage.querySelector(".about-page-name");
const aboutPageBio = aboutPage.querySelector(".about-page-bio");
const aboutPageIdentity = aboutPage.querySelector(".about-page-identity");
const aboutPageQuote = aboutPage.querySelector(".about-page-quote-text");
const aboutPageQuoteAuthor = aboutPage.querySelector(".about-page-quote-author");
const dimensionPage = document.querySelector("#dimension-page");
const dimensionPageIndex = dimensionPage.querySelector(".dimension-page-index");
const dimensionPageTag = dimensionPage.querySelector(".dimension-page-tag");
const dimensionPageTitle = dimensionPage.querySelector("#dimension-page-title");
const dimensionPagePrompt = dimensionPage.querySelector(".dimension-page-prompt");
const dimensionPageReflection = dimensionPage.querySelector(".dimension-page-reflection");
const dimensionPageGallery = dimensionPage.querySelector(".dimension-page-gallery");
const pageTransition = document.querySelector(".page-transition");
const soundStatus = dimensionPage.querySelector(".sound-status");
const transitionDuration = 800;
const returnTransitionDuration = 2000;
const dimensionSwitchPhaseDuration = returnTransitionDuration / 2;
const glitterSound = new Audio("activate-glitter-1.mp3");
const arrivalSounds = [
  new Audio("level-up-274134.mp3"),
  new Audio("gaming-stage-successfully-finished.mp3")
];
const futureCards = Array.from(document.querySelectorAll(".vision-card"));
const futurePage = document.querySelector("#future-page");
const futurePageIndex = futurePage.querySelector(".future-page-index");
const futurePageTag = futurePage.querySelector(".future-page-tag");
const futurePageTitle = futurePage.querySelector("#future-page-title");
const futurePagePrompt = futurePage.querySelector(".future-page-prompt");
const futurePageReflection = futurePage.querySelector(".future-page-reflection");
const futureSoundStatus = futurePage.querySelector(".future-sound-status");
let activeDimensionIndex = -1;
let activeFutureIndex = -1;
let transitionInProgress = false;
let returnFocus = null;
let bitFlipTimer = null;

function renderAboutPage() {
  const bioCard = aboutSection.querySelector(".bio-card");
  const name = bioCard.querySelector("h3 .editable").textContent;
  const biography = bioCard.querySelector(".editable-block");
  const identity = aboutSection.querySelector(".editable-list");
  const quote = aboutSection.querySelector(".quote p");
  const quoteAuthor = aboutSection.querySelector(".quote cite");

  aboutPageName.textContent = `Hello, I am ${name}.`;
  aboutPageBio.innerHTML = biography.innerHTML;
  aboutPageBio.dataset.placeholder = biography.dataset.placeholder;
  aboutPageIdentity.innerHTML = identity.innerHTML;
  aboutPageQuote.innerHTML = quote.innerHTML;
  aboutPageQuoteAuthor.innerHTML = quoteAuthor.innerHTML;
  aboutPageBackdrop.classList.remove("is-revealing");
  aboutPage.hidden = false;
  void aboutPageBackdrop.offsetWidth;
  aboutPageBackdrop.classList.add("is-revealing");
  document.body.classList.add("dimension-page-open");
}

function enterAboutPage() {
  if (transitionInProgress) return;
  transitionInProgress = true;
  playSound(glitterSound);

  const showPage = () => {
    renderAboutPage();
    aboutPageTitle.focus();
    playSound(arrivalSounds[Math.floor(Math.random() * arrivalSounds.length)]);
    window.setTimeout(() => {
      stopBinaryTransition();
      document.body.classList.remove("dimension-transitioning");
      transitionInProgress = false;
    }, 100);
  };

  const startTransition = () => {
    startBinaryTransition();
    window.setTimeout(showPage, transitionDuration);
  };

  if (aboutPage.hidden) {
    preparePageTransition().then(startTransition);
  } else {
    startTransition();
  }
}

const transitionBitCount = window.matchMedia("(max-width: 600px)").matches ? 70 : 120;
for (let index = 0; index < transitionBitCount; index += 1) {
  const bit = document.createElement("span");
  bit.textContent = Math.random() < 0.5 ? "0" : "1";
  pageTransition.appendChild(bit);
}

function randomizeTransitionBits(duration = transitionDuration) {
  pageTransition.querySelectorAll("span").forEach((bit) => {
    const delay = Math.random() * Math.min(250, duration * 0.35);

    bit.textContent = Math.random() < 0.5 ? "0" : "1";
    bit.style.setProperty("--bit-x", `${Math.random() * 100}%`);
    bit.style.setProperty("--bit-y", `${Math.random() * 100}%`);
    bit.style.setProperty("--bit-size", `${22 + Math.random() * 28}px`);
    bit.style.setProperty("--bit-delay", `${delay}ms`);
    bit.style.setProperty("--bit-duration", `${duration - delay}ms`);
  });
}

async function preparePageTransition() {
  document.body.classList.remove("dimension-page-open");
  document.body.classList.add("transition-background-blur");
  await new Promise((resolve) => window.setTimeout(resolve, 150));
  document.body.classList.remove("transition-background-blur");
}

function startBinaryTransition({ impact = true, duration = transitionDuration } = {}) {
  stopBinaryTransition();
  if (!impact) pageTransition.classList.add("no-impact");
  randomizeTransitionBits(duration);
  void pageTransition.offsetWidth;
  pageTransition.classList.add("playing");
  document.body.classList.add("dimension-transitioning");
  bitFlipTimer = window.setInterval(() => {
    pageTransition.querySelectorAll("span").forEach((bit) => {
      if (Math.random() < 0.3) bit.textContent = bit.textContent === "0" ? "1" : "0";
    });
  }, 80);
}

function stopBinaryTransition() {
  window.clearInterval(bitFlipTimer);
  bitFlipTimer = null;
  pageTransition.classList.remove("playing", "no-impact");
}

function playSound(audio, status = soundStatus) {
  audio.currentTime = 0;
  audio.volume = 0.3;
  audio.play().then(() => {
    status.textContent = "";
  }).catch(() => {
    status.textContent = "Sound could not be played. Check your browser's audio settings.";
  });
}

function updateDimensionRoute(index, pushHistory = false) {
  const url = new URL(window.location.href);
  const route = `#dimension/${dimensionCards[index].id}`;
  if (url.hash === route) return;

  url.hash = route;
  window.history[pushHistory ? "pushState" : "replaceState"](null, "", url);
}

function renderDimension(index, revealDuration = 2000, pushHistory = false) {
  const card = dimensionCards[index];
  const title = card.querySelector("h3").textContent;
  const reflection = card.querySelector(".reflection");

  activeDimensionIndex = index;
  updateDimensionRoute(index, pushHistory);
  dimensionPage.classList.remove("is-revealing");
  dimensionPage.classList.toggle("dimension-page--philosophical", card.id === "philosophical");
  dimensionPage.classList.toggle("dimension-page--sociological", card.id === "sociological");
  dimensionPage.classList.toggle("dimension-page--anthropological", card.id === "anthropological");
  dimensionPage.classList.toggle("dimension-page--psychological", card.id === "psychological");
  dimensionPage.classList.toggle("dimension-page--physical", card.id === "physical");
  dimensionPage.classList.toggle("dimension-page--digital", card.id === "digital");
  dimensionPageIndex.textContent = `${card.querySelector(".dimension-index").textContent} / 02.6`;
  dimensionPageTag.textContent = card.querySelector(".dimension-tag").textContent;
  dimensionPageTitle.textContent = title;
  dimensionPagePrompt.textContent = card.querySelector(".prompt").textContent;
  dimensionPageReflection.innerHTML = reflection.innerHTML;
  dimensionPageReflection.dataset.placeholder = reflection.dataset.placeholder;
  dimensionPageReflection.setAttribute("aria-label", `${title} reflection`);
  const galleryPages = ["philosophical", "sociological", "anthropological", "psychological", "physical", "digital"];
  dimensionPageGallery.hidden = !galleryPages.includes(card.id);
  dimensionPageGallery.querySelectorAll(".dimension-page-image").forEach((image) => {
    image.hidden = image.dataset.galleryPage !== card.id;
  });
  dimensionPage.style.setProperty("--dimension-reveal-duration", `${revealDuration}ms`);
  void dimensionPage.offsetWidth;
  dimensionPage.classList.add("is-revealing");
  dimensionPage.hidden = false;
  document.body.classList.add("dimension-page-open");
}

function renderFutureGoal(index) {
  const card = futureCards[index];
  const description = card.querySelector("p[contenteditable='true']");

  activeFutureIndex = index;
  futurePageIndex.textContent = `03.${index + 1} / 03.3`;
  futurePageTag.textContent = card.querySelector(".vision-year").textContent;
  futurePageTitle.textContent = card.querySelector("h3").textContent;
  futurePagePrompt.textContent = "The future I am working toward";
  futurePageReflection.innerHTML = description.innerHTML;
  futurePageReflection.dataset.placeholder = description.dataset.placeholder;
  futurePageReflection.setAttribute("aria-label", `${card.querySelector("h3").textContent} description`);
  futurePage.hidden = false;
  document.body.classList.add("dimension-page-open");
}

function enterFutureGoal(index) {
  if (transitionInProgress || index < 0 || index >= futureCards.length) return;
  transitionInProgress = true;
  playSound(glitterSound, futureSoundStatus);
  if (activeFutureIndex >= 0 && !futurePage.hidden) {
    futureCards[activeFutureIndex].querySelector("p[contenteditable='true']").innerHTML = futurePageReflection.innerHTML;
  }

  const showPage = () => {
    renderFutureGoal(index);
    futurePageTitle.focus();
    playSound(arrivalSounds[Math.floor(Math.random() * arrivalSounds.length)], futureSoundStatus);
    window.setTimeout(() => {
      stopBinaryTransition();
      document.body.classList.remove("dimension-transitioning");
      transitionInProgress = false;
    }, 100);
  };

  const startTransition = () => {
    startBinaryTransition();
    window.setTimeout(showPage, transitionDuration);
  };

  if (futurePage.hidden) {
    preparePageTransition().then(startTransition);
  } else {
    startTransition();
  }
}

function fadePageToBlack(openPage, onCovered, duration = returnTransitionDuration) {
  openPage.style.setProperty("--dimension-darken-duration", `${duration}ms`);
  const preventScroll = (event) => event.preventDefault();
  openPage.addEventListener("wheel", preventScroll, { passive: false });
  openPage.addEventListener("touchmove", preventScroll, { passive: false });
  openPage.classList.add("is-closing");
  window.setTimeout(() => {
    onCovered();
    openPage.classList.remove("is-closing");
    openPage.style.removeProperty("--dimension-darken-duration");
    openPage.removeEventListener("wheel", preventScroll);
    openPage.removeEventListener("touchmove", preventScroll);
    transitionInProgress = false;
  }, duration);
}

function closeDimensionPage() {
  if (transitionInProgress) return;
  const openPage = [aboutPage, dimensionPage, futurePage].find((page) => !page.hidden);
  if (!openPage) return;

  transitionInProgress = true;
  fadePageToBlack(openPage, () => {
    aboutPage.hidden = true;
    dimensionPage.hidden = true;
    futurePage.hidden = true;
    if (openPage === dimensionPage && window.location.hash.startsWith("#dimension/")) {
      const returnUrl = new URL(window.location.href);
      returnUrl.hash = "dimensions";
      window.history.replaceState(null, "", returnUrl);
    }
    document.body.classList.remove("dimension-page-open");
    if (returnFocus) returnFocus.focus({ preventScroll: true });
    returnFocus = null;
    document.body.classList.remove("dimension-transitioning");
  });
}

aboutSection.querySelector(".about-entry").addEventListener("click", () => {
  returnFocus = aboutSection.querySelector(".about-open");
  enterAboutPage();
});

aboutPage.querySelector(".about-back").addEventListener("click", () => {
  const bioCard = aboutSection.querySelector(".bio-card");
  bioCard.querySelector(".editable-block").innerHTML = aboutPageBio.innerHTML;
  const sourceIdentity = aboutSection.querySelector(".editable-list");
  sourceIdentity.innerHTML = aboutPageIdentity.innerHTML;
  aboutSection.querySelector(".quote p").innerHTML = aboutPageQuote.innerHTML;
  aboutSection.querySelector(".quote cite").innerHTML = aboutPageQuoteAuthor.innerHTML;
  playSound(glitterSound);
  closeDimensionPage();
});

aboutPageBio.addEventListener("input", () => {
  aboutSection.querySelector(".bio-card .editable-block").innerHTML = aboutPageBio.innerHTML;
});
aboutPageIdentity.addEventListener("input", () => {
  aboutSection.querySelector(".editable-list").innerHTML = aboutPageIdentity.innerHTML;
});
aboutPageQuote.addEventListener("input", () => {
  aboutSection.querySelector(".quote p").innerHTML = aboutPageQuote.innerHTML;
});
aboutPageQuoteAuthor.addEventListener("input", () => {
  aboutSection.querySelector(".quote cite").innerHTML = aboutPageQuoteAuthor.innerHTML;
});

function enterDimension(index, shouldAnimate, shouldPlayClick) {
  if (transitionInProgress || index < 0 || index >= dimensionCards.length) return;
  transitionInProgress = true;
  const pushRoute = dimensionPage.hidden && shouldAnimate;
  if (shouldPlayClick) playSound(glitterSound);
  if (!dimensionPage.hidden) {
    const oldReflection = dimensionCards[activeDimensionIndex].querySelector(".reflection");
    oldReflection.innerHTML = dimensionPageReflection.innerHTML;
  }

  const showPage = () => {
    renderDimension(index, 2000, pushRoute);
    dimensionPageTitle.focus();
    if (shouldAnimate) {
      const sound = arrivalSounds[Math.floor(Math.random() * arrivalSounds.length)];
      playSound(sound);
    }
    window.setTimeout(() => {
      stopBinaryTransition();
      document.body.classList.remove("dimension-transitioning");
      transitionInProgress = false;
    }, shouldAnimate ? 100 : 0);
  };

  if (!shouldAnimate) {
    showPage();
    return;
  }

  const startTransition = () => {
    startBinaryTransition();
    window.setTimeout(showPage, transitionDuration);
  };

  if (dimensionPage.hidden) {
    preparePageTransition().then(startTransition);
  } else {
    startTransition();
  }
}

function transitionDimension(index) {
  if (transitionInProgress || index < 0 || index >= dimensionCards.length || dimensionPage.hidden) return;
  transitionInProgress = true;
  playSound(glitterSound);
  if (activeDimensionIndex >= 0) {
    const oldReflection = dimensionCards[activeDimensionIndex].querySelector(".reflection");
    oldReflection.innerHTML = dimensionPageReflection.innerHTML;
  }

  fadePageToBlack(dimensionPage, () => {
    renderDimension(index, dimensionSwitchPhaseDuration);
    dimensionPageTitle.focus({ preventScroll: true });
    const sound = arrivalSounds[Math.floor(Math.random() * arrivalSounds.length)];
    playSound(sound);
  }, dimensionSwitchPhaseDuration);
}

dimensionCards.forEach((card, index) => {
  const openButton = card.querySelector(".dimension-open");
  openButton.addEventListener("click", () => {
    returnFocus = openButton;
    enterDimension(index, true, true);
  });
  card.addEventListener("click", (event) => {
    if (event.target.closest("[contenteditable='true'], button")) return;
    returnFocus = openButton;
    enterDimension(index, true, true);
  });
});

dimensionPage.querySelector(".dimension-back").addEventListener("click", () => {
  if (activeDimensionIndex >= 0) {
    const reflection = dimensionCards[activeDimensionIndex].querySelector(".reflection");
    reflection.innerHTML = dimensionPageReflection.innerHTML;
  }
  playSound(glitterSound);
  closeDimensionPage();
});

dimensionPageReflection.addEventListener("input", () => {
  if (activeDimensionIndex < 0) return;
  dimensionCards[activeDimensionIndex].querySelector(".reflection").innerHTML = dimensionPageReflection.innerHTML;
});

dimensionPage.querySelector(".dimension-previous").addEventListener("click", () => {
  const nextIndex = (activeDimensionIndex + dimensionCards.length - 1) % dimensionCards.length;
  transitionDimension(nextIndex);
});
dimensionPage.querySelector(".dimension-next").addEventListener("click", () => {
  const nextIndex = (activeDimensionIndex + 1) % dimensionCards.length;
  transitionDimension(nextIndex);
});

futureCards.forEach((card, index) => {
  const openButton = card.querySelector(".vision-open");
  openButton.addEventListener("click", () => {
    returnFocus = openButton;
    enterFutureGoal(index);
  });
  card.addEventListener("click", (event) => {
    if (event.target.closest("[contenteditable='true'], button")) return;
    returnFocus = openButton;
    enterFutureGoal(index);
  });
});

futurePage.querySelector(".future-back").addEventListener("click", () => {
  if (activeFutureIndex >= 0) {
    futureCards[activeFutureIndex].querySelector("p[contenteditable='true']").innerHTML = futurePageReflection.innerHTML;
  }
  playSound(glitterSound);
  closeDimensionPage();
});

futurePageReflection.addEventListener("input", () => {
  if (activeFutureIndex < 0) return;
  futureCards[activeFutureIndex].querySelector("p[contenteditable='true']").innerHTML = futurePageReflection.innerHTML;
});

futurePage.querySelector(".future-previous").addEventListener("click", () => {
  const nextIndex = (activeFutureIndex + futureCards.length - 1) % futureCards.length;
  enterFutureGoal(nextIndex);
});
futurePage.querySelector(".future-next").addEventListener("click", () => {
  const nextIndex = (activeFutureIndex + 1) % futureCards.length;
  enterFutureGoal(nextIndex);
});

const heroArt = document.querySelector(".hero-art");
const whoAmISection = document.querySelector("#who-am-i");
const lanyardNeck = document.querySelector(".lanyard-neck");
const lanyardPaths = [...document.querySelectorAll(".id-lanyard path")];
const ropeSegments = 18;
const maxBadgeTilt = 8;
let badgePhysicsReady = false;
let badgeFrame = 0;
let previousBadgeFrame = 0;
let draggingBadge = false;
let badgePointerId = null;
let badgeBase = { x: 0, y: 0 };
let badgePosition = { x: 0, y: 0 };
let badgeAnchor = { x: 0, y: 0 };
let badgeLength = 0;
let badgeCurrentLength = 0;
let badgeLengthVelocity = 0;
let badgeScrollOffsetY = 0;
let badgeSwingAngle = 0;
let badgeSwingVelocity = 0;
let badgeAngle = 0;
let badgeAngularVelocity = 0;
let badgePointerOffset = { x: 0, y: 0 };
let badgeDragTargetAngle = 0;
let badgeDragTargetLength = 0;
let ropePoints = [];
let introLanyardFrame = 0;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getBadgeCenterBounds() {
  const artRect = heroArt.getBoundingClientRect();
  const heroRect = heroArt.closest(".hero").getBoundingClientRect();
  const width = portrait.offsetWidth;
  const height = portrait.offsetHeight;
  const corners = [[-width / 2, 0], [width / 2, 0], [-width / 2, height], [width / 2, height]];
  const offsets = [-maxBadgeTilt, maxBadgeTilt].flatMap((cardAngle) => {
    const radians = cardAngle * Math.PI / 180;
    const cosine = Math.cos(radians);
    const sine = Math.sin(radians);
    return corners.map(([x, y]) => ({
      x: x * cosine - y * sine,
      y: x * sine + y * cosine
    }));
  });
  const minOffsetX = Math.min(...offsets.map((point) => point.x));
  const maxOffsetX = Math.max(...offsets.map((point) => point.x));
  const minOffsetY = Math.min(...offsets.map((point) => point.y));
  const maxOffsetY = Math.max(...offsets.map((point) => point.y));
  const margin = 6;
  const left = heroRect.left + margin - artRect.left;
  const right = heroRect.right - margin - artRect.left;
  const top = heroRect.top + margin - artRect.top;
  const bottom = heroRect.bottom - margin - artRect.top;

  return {
    minX: left - minOffsetX,
    maxX: right - maxOffsetX,
    minY: top - minOffsetY,
    maxY: bottom - maxOffsetY
  };
}

function clampBadgePosition(position) {
  const deltaX = position.x - badgeAnchor.x;
  const deltaY = position.y - badgeAnchor.y;
  const distance = Math.hypot(deltaX, deltaY) || 1;
  const constrainedLength = Math.min(distance, badgeLength);
  return {
    x: badgeAnchor.x + (deltaX / distance) * constrainedLength,
    y: badgeAnchor.y + (deltaY / distance) * constrainedLength
  };
}

function getBadgePositionAtSwing(angle, length = badgeCurrentLength) {
  return {
    x: badgeAnchor.x + Math.sin(angle) * length,
    y: badgeAnchor.y + Math.cos(angle) * length
  };
}

function initializeBadgePhysics() {
  return;
}

function updateBadgeAppearance() {
  portrait.style.setProperty("--badge-x", `${badgePosition.x - badgeBase.x}px`);
  portrait.style.setProperty("--badge-y", `${badgePosition.y - badgeBase.y + badgeScrollOffsetY}px`);
  portrait.style.setProperty("--badge-angle", `${badgeAngle}deg`);
}

function updateBadgeScrollFollow() {
  if (!badgePhysicsReady || draggingBadge) return;

  const portraitRect = portrait.getBoundingClientRect();
  const naturalTop = portraitRect.top - badgeScrollOffsetY;
  const stickyTop = 24;
  const barrierTop = whoAmISection.getBoundingClientRect().top - portraitRect.height - 12;
  const targetTop = naturalTop < stickyTop ? Math.min(stickyTop, barrierTop) : naturalTop;
  const scrollOffset = targetTop - naturalTop;

  if (Math.abs(scrollOffset - badgeScrollOffsetY) < 0.25) return;
  badgeScrollOffsetY = scrollOffset;
  updateBadgeAppearance();
  wakeBadge();
}

function drawLanyard() {
  return;
}

function syncLanyardEndpoint() {
  return;
}

function getCardClipPoint() {
  const artRect = heroArt.getBoundingClientRect();
  const clipRect = document.querySelector(".id-card-clip").getBoundingClientRect();
  return {
    x: clipRect.left + clipRect.width / 2 - artRect.left,
    y: clipRect.top + clipRect.height / 2 - artRect.top
  };
}

function drawIntroLanyard() {
  return;
}

function animateIntroLanyard() {
  return;
}

function simulateLanyard(delta) {
  const lastIndex = ropePoints.length - 1;
  const visualPosition = {
    x: badgePosition.x,
    y: badgePosition.y + badgeScrollOffsetY
  };
  const deltaX = visualPosition.x - badgeAnchor.x;
  const deltaY = visualPosition.y - badgeAnchor.y;
  const distance = Math.hypot(deltaX, deltaY) || 1;
  const bendDirection = Math.sign(deltaX) || 1;
  const bendAmount = Math.min(18, distance * 0.09);

  ropePoints.forEach((point, index) => {
    const progress = index / lastIndex;
    point.x = badgeAnchor.x + deltaX * progress;
    point.y = badgeAnchor.y + deltaY * progress;
    point.x += Math.sin(progress * Math.PI) * bendDirection * bendAmount;
    point.previousX = point.x;
    point.previousY = point.y;
  });
}

function animateBadge(timestamp) {
  badgeFrame = 0;
  return;
}

function wakeBadge() {
  return;
}

function finishBadgeDrag(event) {
  if (!draggingBadge || (badgePointerId !== null && event.pointerId !== badgePointerId)) return;
  draggingBadge = false;
  portrait.classList.remove("is-dragging");
  if (portrait.hasPointerCapture(event.pointerId)) portrait.releasePointerCapture(event.pointerId);
  badgePointerId = null;
  updateBadgeScrollFollow();
  wakeBadge();
}

function finishPortraitIntro(event) {
  if (event.target !== portrait) return;
  document.body.classList.remove("cyber-intro");
  portrait.classList.remove("photo-snapped");
  portrait.removeEventListener("animationend", finishPortraitIntro);
}
portrait.addEventListener("animationend", finishPortraitIntro);

portrait.setAttribute("aria-label", "Student ID card");

window.addEventListener("resize", () => {});

function syncDimensionRoute() {
  const route = window.location.hash.match(/^#dimension\/([a-z0-9-]+)$/i);
  if (!route) {
    if (!dimensionPage.hidden && !transitionInProgress) closeDimensionPage();
    return;
  }

  const index = dimensionCards.findIndex((card) => card.id === route[1].toLowerCase());
  if (index < 0) return;
  returnFocus = null;

  if (dimensionPage.hidden) {
    enterDimension(index, false, false);
  } else if (activeDimensionIndex !== index && !transitionInProgress) {
    transitionDimension(index);
  }
}

window.addEventListener("hashchange", syncDimensionRoute);
syncDimensionRoute();

