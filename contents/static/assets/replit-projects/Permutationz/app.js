function showPermutations() {
  const value = document.getElementById('permutationInput').value;
  if (!value) {
    document.getElementById('permutationSummary').textContent = 'Enter at least one character.';
    document.getElementById('permutationOutput').textContent = '';
    return;
  }
  const results = perm(value);
  document.getElementById('permutationSummary').textContent =
      results.length.toLocaleString() + ' permutations';
  document.getElementById('permutationOutput').textContent = results.join(', ');
}

function showLCS() {
  const first = document.getElementById('stringOne').value;
  const second = document.getElementById('stringTwo').value;
  const length = doLCS(first, second);
  document.getElementById('lcsOutput').textContent =
      'Longest common subsequence length: ' + length;
}

document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('permutationButton').addEventListener('click', showPermutations);
  document.getElementById('lcsButton').addEventListener('click', showLCS);
  showPermutations();
  showLCS();
});
