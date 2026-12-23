const textOutput = document.getElementById("text-output");
const keyboardEl = document.getElementById("keyboard");
const charCountEl = document.getElementById("char-count");
const copyBtn = document.getElementById("copy-btn");
const clearBtn = document.getElementById("clear-btn");

let isCaps = false;
let isShift = false;

// Keyboard layout rows: [normalKey, shiftKey] or special action strings
const rows = [
  [
    ["`", "~"], ["1", "!"], ["2", "@"], ["3", "#"], ["4", "$"], ["5", "%"],
    ["6", "^"], ["7", "&"], ["8", "*"], ["9", "("], ["0", ")"], ["-", "_"],
    ["=", "+"], "Backspace"
  ],
  [
    ["q", "Q"], ["w", "W"], ["e", "E"], ["r", "R"], ["t", "T"], ["y", "Y"],
    ["u", "U"], ["i", "I"], ["o", "O"], ["p", "P"], ["[", "{"], ["]", "}"],
    ["\\", "|"]
  ],
  [
    "CapsLock", ["a", "A"], ["s", "S"], ["d", "D"], ["f", "F"], ["g", "G"],
    ["h", "H"], ["j", "J"], ["k", "K"], ["l", "L"], [";", ":"], ["'", "\""],
    "Enter"
  ],
  [
    "Shift", ["z", "Z"], ["x", "X"], ["c", "C"], ["v", "V"], ["b", "B"],
    ["n", "N"], ["m", "M"], [",", "<"], [".", ">"], ["/", "?"], "Shift"
  ],
  [
    "Space"
  ]
];

function updateCharCount() {
  charCountEl.textContent = textOutput.value.length + " chars";
}

// Insert text at the current cursor position inside textarea
function insertAtCursor(char) {
  const start = textOutput.selectionStart;
  const end = textOutput.selectionEnd;
  const current = textOutput.value;

  textOutput.value = current.slice(0, start) + char + current.slice(end);
  textOutput.selectionStart = textOutput.selectionEnd = start + char.length;
  textOutput.focus();
  updateCharCount();
}

function handleBackspace() {
  const start = textOutput.selectionStart;
  const end = textOutput.selectionEnd;
  const current = textOutput.value;

  if (start !== end) {
    // Delete highlighted selection
    textOutput.value = current.slice(0, start) + current.slice(end);
    textOutput.selectionStart = textOutput.selectionEnd = start;
  } else if (start > 0) {
    // Delete one character before cursor
    textOutput.value = current.slice(0, start - 1) + current.slice(start);
    textOutput.selectionStart = textOutput.selectionEnd = start - 1;
  }

  textOutput.focus();
  updateCharCount();
}

function renderKeyboard() {
  keyboardEl.innerHTML = "";

  for (let r = 0; r < rows.length; r++) {
    const rowDiv = document.createElement("div");
    rowDiv.className = "key-row";

    for (let k = 0; k < rows[r].length; k++) {
      const keyData = rows[r][k];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "key";

      if (typeof keyData === "string") {
        // Special keys: Backspace, CapsLock, Enter, Shift, Space
        if (keyData === "Backspace") {
          btn.textContent = "⌫ Backspace";
          btn.classList.add("key-extra-wide");
          btn.addEventListener("click", handleBackspace);
        } else if (keyData === "CapsLock") {
          btn.textContent = "Caps Lock";
          btn.classList.add("key-extra-wide");
          if (isCaps) btn.classList.add("active");
          btn.addEventListener("click", function () {
            isCaps = !isCaps;
            renderKeyboard();
            textOutput.focus();
          });
        } else if (keyData === "Enter") {
          btn.textContent = "↵ Enter";
          btn.classList.add("key-extra-wide");
          btn.addEventListener("click", function () {
            insertAtCursor("\n");
          });
        } else if (keyData === "Shift") {
          btn.textContent = "⇧ Shift";
          btn.classList.add("key-extra-wide");
          if (isShift) btn.classList.add("active");
          btn.addEventListener("click", function () {
            isShift = !isShift;
            renderKeyboard();
            textOutput.focus();
          });
        } else if (keyData === "Space") {
          btn.textContent = "Space";
          btn.classList.add("key-space");
          btn.addEventListener("click", function () {
            insertAtCursor(" ");
          });
        }
      } else {
        // Character keys: [normal, shifted]
        const normalChar = keyData[0];
        const shiftChar = keyData[1];
        const isLetter = /^[a-z]$/.test(normalChar);

        let outputChar = normalChar;
        if (isLetter) {
          // Caps Lock and Shift toggle letter case (XOR behavior)
          outputChar = isCaps !== isShift ? shiftChar : normalChar;
          btn.textContent = outputChar;
        } else {
          // Numbers & punctuation only change on Shift (not Caps Lock)
          outputChar = isShift ? shiftChar : normalChar;
          btn.innerHTML = `<span class="sub-symbol">${shiftChar}</span><span>${outputChar}</span>`;
        }

        btn.addEventListener("click", function () {
          insertAtCursor(outputChar);
          if (isShift) {
            isShift = false;
            renderKeyboard();
          }
        });
      }

      rowDiv.appendChild(btn);
    }

    keyboardEl.appendChild(rowDiv);
  }
}

copyBtn.addEventListener("click", function () {
  if (textOutput.value === "") return;
  navigator.clipboard.writeText(textOutput.value);
  copyBtn.textContent = "Copied!";
  setTimeout(function () {
    copyBtn.textContent = "Copy Text";
  }, 1500);
});

clearBtn.addEventListener("click", function () {
  textOutput.value = "";
  updateCharCount();
  textOutput.focus();
});

textOutput.addEventListener("input", updateCharCount);

renderKeyboard();
