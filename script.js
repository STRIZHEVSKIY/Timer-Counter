const textInput = document.getElementById('text-input');
let countChar = document.getElementById('char-count');

textInput.addEventListener('input', () => {
  if (textInput.value.length > 50) {
    textInput.value = textInput.value.slice(0, 50);
  }
  let count = textInput.value.length;
  countChar.textContent = `Character Count: ${count}/50`;
   countChar.style.color = count >= 50 ? 'red' : '#2F5356';
});