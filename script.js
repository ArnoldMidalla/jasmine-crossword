let currentLevel = 0;
let timerInterval;
let timeElapsed = 0;
let score = 0;

// LEVELS
const levels = [
  // LEVEL 1
  {
    size: 10,

    grid: [
      ["", "", "", "", "", "", "", "R", "", ""],
      ["", "", "", "", "", "B", "R", "A", "I", "N"],
      ["", "", "", "K", "", "", "", "I", "", ""],
      ["", "", "", "E", "", "", "", "N", "", ""],
      ["", "", "", "Y", "", "", "", "", "", ""],
      ["", "", "", "B", "", "", "", "", "", ""],
      ["S", "C", "H", "O", "O", "L", "", "", "", ""],
      ["", "", "", "A", "", "", "", "", "", ""],
      ["", "", "", "R", "", "", "", "", "", ""],
      ["", "", "", "D", "", "", "", "", "", ""],
    ],

    clues: {
      across: [
        {
          num: 1,
          clue: "I think, therefore I am. What am I?",
          answer: "BRAIN",
        },

        {
          num: 5,
          clue: "Where SSS2 students like Jasmine study",
          answer: "SCHOOL",
        },
      ],

      down: [
        {
          num: 2,
          clue: "I fall from the sky but never get hurt",
          answer: "RAIN",
        },

        {
          num: 3,
          clue: "I have keys but open no locks",
          answer: "KEYBOARD",
        },
      ],
    },
  },

  // LEVEL 2
  {
    size: 10,

    grid: Array(10)
      .fill()
      .map(() => Array(10).fill("")),

    clues: {
      across: [
        {
          num: 1,
          clue: "The more you take, the more you leave behind",
          answer: "FOOTSTEPS",
        },

        {
          num: 8,
          clue: "What has hands but cannot clap?",
          answer: "CLOCK",
        },
      ],

      down: [
        {
          num: 2,
          clue: "I speak without a mouth and hear without ears",
          answer: "ECHO",
        },

        {
          num: 4,
          clue: "What has a neck but no head?",
          answer: "BOTTLE",
        },
      ],
    },
  },

  // LEVEL 3
  {
    size: 10,

    grid: Array(10)
      .fill()
      .map(() => Array(10).fill("")),

    clues: {
      across: [
        {
          num: 1,
          clue: "What can travel around the world while staying in a corner?",
          answer: "STAMP",
        },

        {
          num: 6,
          clue: "What gets wetter as it dries?",
          answer: "TOWEL",
        },
      ],

      down: [
        {
          num: 2,
          clue: "I have cities but no houses",
          answer: "MAP",
        },

        {
          num: 3,
          clue: "What can you break without touching it?",
          answer: "PROMISE",
        },

        {
          num: 5,
          clue: "What has one eye but can't see?",
          answer: "NEEDLE",
        },
      ],
    },
  },
];

// LEVEL 2 GRID
levels[1].grid[0] = ["F", "O", "O", "T", "S", "T", "E", "P", "S", ""];
levels[1].grid[1] = ["", "", "", "", "", "", "C", "", "", ""];
levels[1].grid[2] = ["", "B", "", "", "", "", "H", "", "", ""];
levels[1].grid[3] = ["", "O", "", "", "C", "L", "O", "C", "K", ""];
levels[1].grid[4] = ["", "T", "", "", "", "", "", "", "", ""];
levels[1].grid[5] = ["", "T", "", "", "", "", "", "", "", ""];
levels[1].grid[6] = ["", "L", "", "", "", "", "", "", "", ""];
levels[1].grid[7] = ["", "E", "", "", "", "", "", "", "", ""];

// LEVEL 3 GRID
levels[2].grid[0] = ["", "", "", "", "M", "", "", "", "", ""];
levels[2].grid[1] = ["", "", "S", "T", "A", "M", "P", "", "", ""];
levels[2].grid[2] = ["", "", "", "", "P", "", "", "", "", ""];
levels[2].grid[3] = ["", "", "P", "", "", "", "", "", "", ""];
levels[2].grid[4] = ["", "", "R", "", "", "", "", "", "", ""];
levels[2].grid[5] = ["", "T", "O", "W", "E", "L", "", "", "", ""];
levels[2].grid[6] = ["", "", "M", "", "", "", "", "", "", ""];
levels[2].grid[7] = ["", "", "I", "", "", "", "", "", "", ""];
levels[2].grid[8] = ["", "", "S", "", "", "", "", "", "", ""];
levels[2].grid[9] = ["", "N", "E", "E", "D", "L", "E", "", "", ""];

// START GAME
function startGame() {
  document.getElementById("homeScreen").style.display = "none";

  document.getElementById("gameContainer").style.display = "block";

  startTimer();

  document.getElementById("bgMusic").play();
}

// CREATE GRID
function createGrid() {
  const level = levels[currentLevel];

  const gridEl = document.getElementById("grid");

  gridEl.innerHTML = "";

  gridEl.style.gridTemplateColumns = `repeat(${level.size}, 1fr)`;

  for (let i = 0; i < level.size; i++) {
    for (let j = 0; j < level.size; j++) {
      const cell = document.createElement("div");

      cell.classList.add("cell");

      cell.dataset.row = i;
      cell.dataset.col = j;

      if (level.grid[i][j] !== "") {
        cell.contentEditable = true;

        cell.spellcheck = false;

        cell.addEventListener("click", () => selectCell(i, j));

        cell.addEventListener("input", handleInput);
      } else {
        cell.classList.add("black");
      }

      gridEl.appendChild(cell);
    }
  }
}

// HANDLE INPUT
function handleInput(e) {
  e.target.textContent = e.target.textContent
    .replace(/[^A-Z]/gi, "")
    .charAt(0)
    .toUpperCase();

  checkAutoWin();
}

// SELECT CELL
function selectCell(row, col) {
  document
    .querySelectorAll(".cell")
    .forEach((c) => c.classList.remove("highlight"));

  document.querySelectorAll(".cell").forEach((c) => {
    if (parseInt(c.dataset.row) === row && parseInt(c.dataset.col) === col) {
      c.classList.add("highlight");
    }
  });
}

// LOAD CLUES
function loadClues() {
  const level = levels[currentLevel];

  document.getElementById("across-clues").innerHTML = level.clues.across
    .map((c) => `<li><strong>${c.num}.</strong> ${c.clue}</li>`)
    .join("");

  document.getElementById("down-clues").innerHTML = level.clues.down
    .map((c) => `<li><strong>${c.num}.</strong> ${c.clue}</li>`)
    .join("");
}

// TIMER
function startTimer() {
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    timeElapsed++;

    document.getElementById("timer").textContent = timeElapsed;
  }, 1000);
}

// CHECK ANSWERS
function checkAnswers() {
  const level = levels[currentLevel];

  let correct = true;

  document.querySelectorAll(".cell").forEach((cell) => {
    if (!cell.classList.contains("black")) {
      const row = parseInt(cell.dataset.row);

      const col = parseInt(cell.dataset.col);

      const expected = level.grid[row][col];

      const typed = cell.textContent.toUpperCase();

      if (typed !== expected) {
        correct = false;

        cell.style.background = "#ffb3b3";
      } else {
        cell.style.background = "#b8ffb8";
      }
    }
  });

  if (correct) {
    score += 10;

    document.getElementById("score").textContent = score;

    document.getElementById("message").innerHTML =
      "🎉 Excellent! Level Completed!";

    document.getElementById("winSound").play();
  } else {
    document.getElementById("message").innerHTML =
      "❌ Some answers are incorrect.";
  }
}

// AUTO WIN
function checkAutoWin() {
  const level = levels[currentLevel];

  let solved = true;

  document.querySelectorAll(".cell").forEach((cell) => {
    if (!cell.classList.contains("black")) {
      const row = parseInt(cell.dataset.row);

      const col = parseInt(cell.dataset.col);

      if (cell.textContent.toUpperCase() !== level.grid[row][col]) {
        solved = false;
      }
    }
  });

  if (solved) {
    score += 10;

    document.getElementById("score").textContent = score;

    document.getElementById("message").innerHTML = "🏆 Puzzle Solved!";

    document.getElementById("winSound").play();
  }
}

// HINT
function giveHint() {
  const level = levels[currentLevel];

  const cells = [...document.querySelectorAll(".cell")];

  for (const cell of cells) {
    if (!cell.classList.contains("black")) {
      const row = parseInt(cell.dataset.row);

      const col = parseInt(cell.dataset.col);

      if (cell.textContent.toUpperCase() !== level.grid[row][col]) {
        cell.textContent = level.grid[row][col];

        cell.style.background = "#fff3a3";

        break;
      }
    }
  }
}

// CLEAR BOARD
function clearBoard() {
  document.querySelectorAll(".cell").forEach((cell) => {
    if (!cell.classList.contains("black")) {
      cell.textContent = "";

      cell.style.background = "";
    }
  });

  document.getElementById("message").innerHTML = "";
}

// SHOW ANSWERS
function showAnswers() {
  const level = levels[currentLevel];

  document.querySelectorAll(".cell").forEach((cell) => {
    if (!cell.classList.contains("black")) {
      const row = parseInt(cell.dataset.row);

      const col = parseInt(cell.dataset.col);

      cell.textContent = level.grid[row][col];
    }
  });
}

// NEXT LEVEL
function nextLevel() {
  currentLevel = (currentLevel + 1) % levels.length;

  document.getElementById("level").textContent = currentLevel + 1;

  document.getElementById("message").innerHTML = "";

  createGrid();

  loadClues();
}

// RESTART GAME
function restartGame() {
  currentLevel = 0;

  score = 0;

  timeElapsed = 0;

  document.getElementById("score").textContent = score;

  document.getElementById("timer").textContent = timeElapsed;

  document.getElementById("level").textContent = 1;

  createGrid();

  loadClues();

  clearBoard();
}

// MUSIC
function toggleMusic() {
  const music = document.getElementById("bgMusic");

  const btn = document.getElementById("musicBtn");

  if (music.paused) {
    music.play();

    btn.textContent = "🔇 Mute";
  } else {
    music.pause();

    btn.textContent = "🔊 Music";
  }
}

// INITIAL LOAD
createGrid();

loadClues();
