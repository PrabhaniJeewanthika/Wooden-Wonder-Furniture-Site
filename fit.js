// "Will it fit?" Draws the piece against the back wall, to scale. All sizes in cm.
const fitForm = document.getElementById('fit-form');
const fitResult = document.getElementById('fit-result');
const fitPlan = document.getElementById('fit-plan');
const WALKWAY = 75; // comfortable space to walk past

function checkFit() {
  const { roomWidth, roomLength, pieceWidth, pieceDepth } = Object.fromEntries(
    ['roomWidth', 'roomLength', 'pieceWidth', 'pieceDepth'].map(name => [name, Number(fitForm.elements[name].value)]));
  if (![roomWidth, roomLength, pieceWidth, pieceDepth].every(n => n > 0)) {
    fitResult.textContent = 'Fill in all four sizes to see the plan.';
    fitPlan.innerHTML = '';
    return;
  }
  const fits = pieceWidth <= roomWidth && pieceDepth <= roomLength;
  const front = Math.round(roomLength - pieceDepth);
  const side = Math.round((roomWidth - pieceWidth) / 2);
  if (fits) {
    fitResult.textContent = front >= WALKWAY
      ? `It fits. You have ${front} cm in front and ${side} cm on each side.`
      : `It fits, but it is tight. Only ${front} cm is left in front, and ${WALKWAY} cm is comfortable to walk past.`;
  } else if (pieceDepth <= roomWidth && pieceWidth <= roomLength) {
    fitResult.textContent = 'It does not fit this way round. Turn it sideways and it will.';
  } else {
    fitResult.textContent = 'It does not fit in this room. Try a smaller piece.';
  }
  const edge = Math.max(roomWidth, roomLength) * 0.02;
  fitPlan.setAttribute('viewBox', `${-edge} ${-edge} ${roomWidth + edge * 2} ${roomLength + edge * 2}`);
  fitPlan.innerHTML = `
    <rect class="plan-room" width="${roomWidth}" height="${roomLength}" stroke-width="${edge}"/>
    <rect class="plan-piece${fits ? '' : ' too-big'}" x="${(roomWidth - pieceWidth) / 2}" width="${pieceWidth}" height="${pieceDepth}"/>`;
}

fitForm.elements.preset.addEventListener('change', event => {
  const [width, depth] = event.target.value.split('x');
  fitForm.elements.pieceWidth.value = width;
  fitForm.elements.pieceDepth.value = depth;
  checkFit();
});
fitForm.addEventListener('input', checkFit);
fitForm.addEventListener('submit', event => event.preventDefault());
checkFit();
