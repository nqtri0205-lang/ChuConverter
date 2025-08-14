function removeVietnameseTones(str) {
  return str.normalize("NFD")
            .replace(/\p{Diacritic}/gu, "")
            .replace(/đ/g, "d").replace(/Đ/g, "D")
            .replace(/\s+/g, "")
            .toLowerCase();
}

function toTitleCaseUnicode(str) {
  return str.toLowerCase().split(' ').map(word => {
    if (word.length === 0) return '';
    const firstChar = word[0];
    const rest = word.slice(1);
    return firstChar.toLocaleUpperCase('vi-VN') + rest;
  }).join(' ');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1500);
}

function createResultLine(text) {
  const div = document.createElement('div');
  div.className = 'result-line';
  div.textContent = text;
  div.onclick = () => {
    navigator.clipboard.writeText(text).then(() => {
      div.style.backgroundColor = '#bbf7d0';
      showToast("📋 Đã sao chép!");
      setTimeout(() => {
        div.style.backgroundColor = '';
      }, 800);
    });
  };
  return div;
}

function processText() {
  const inputText = document.getElementById("inputText").value.trim();
  const lines = inputText.split('\n');

  const upperDiv = document.getElementById("outputUpper");
  const titleDiv = document.getElementById("outputTitle");
  const noAccentDiv = document.getElementById("outputNoAccent");

  upperDiv.innerHTML = '';
  titleDiv.innerHTML = '';
  noAccentDiv.innerHTML = '';

  lines.forEach(line => {
    if (line.trim() === '') return;

    upperDiv.appendChild(createResultLine(line.toUpperCase()));
    titleDiv.appendChild(createResultLine(toTitleCaseUnicode(line)));
    noAccentDiv.appendChild(createResultLine(removeVietnameseTones(line)));
  });
}


