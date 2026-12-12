// Consume compound cues before considering a single profession.
function decodeSpeech(text, hit = () => {}) {
  const words = text.split(' ');
  const two = {fr:'deux', en:'two', es:'dos', it:'due', de:'zwei'}[language];
  const artists = new Map();
  for (const [name, keys] of Object.entries(artistKeywords)) {
    for (const key of keys) artists.set(clean(key), name);
  }
  let artist, start, cueStart;
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const pair = word === '2' || word === two;
    const next = words[i + 1];
    const name = pair
      ? artists.get('2 ' + next) || artists.get('2 ' + next + 's') || artists.get('2 ' + next + 'es')
      : artists.get(word);
    if (!name) continue;
    if (name !== artist) {
      cueStart = i;
      start = i + (pair ? 2 : 1);
    }
    if (pair) i++;
    artist = name;
  }
  if (!artist) return;
  hit(cueStart, start);
  const positions = new Map(Object.entries(works[artist]).map(([key, url]) => [clean(key), url]));
  const matches = new Set();
  for (let i = start; i < Math.min(start + 18, words.length); i++) {
    let word = words[i];
    if (language === 'de' && /^(erst|zweit|dritt|viert|funft)e[rnms]?$/.test(word)) {
      word = word.replace(/e[rnms]?$/, 'e');
    }
    if (language === 'it' && /^(prim|second|terz|quart|quint)[oa]$/.test(word)) {
      word = word.slice(0, -1) + 'o';
    }
    if (language === 'fr') {
      if (/^1(ere|er|re|e)$/.test(word)) word = '1er';
      word = word.replace(/^([2-5])eme$/, '$1e');
    }
    if (language === 'es' && /^[1-5](o|a|er|ro|do|to)?$/.test(word)) {
      word = ['','1st','2nd','3rd','4th','5th'][Number(word[0])];
    }
    if (positions.has(word)) {
      matches.add(positions.get(word));
      hit(i, i + 1);
    }
  }
  if (matches.size === 1) return [...matches][0];
}
