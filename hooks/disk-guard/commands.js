'use strict';
// Reads a command line, for the guard and for the watcher.

// Splits a command line into simple commands, each a list of words. Quoted text stays one word.
function commands(line) {
  const all = [[]];
  let word = null;
  let quote = '';
  const end = () => { if (word !== null) all[all.length - 1].push(word); word = null; };
  for (const c of line) {
    if (quote) {
      if (c === quote) quote = ''; else word += c;
    } else if (c === '"' || c === "'") {
      quote = c;
      word = word || '';
    } else if (';|&\n(){}'.includes(c)) {
      end();
      all.push([]);
    } else if (/\s/.test(c)) {
      end();
    } else {
      word = (word || '') + c;
    }
  }
  end();
  return all.filter(words => words.length);
}

// Options that take the next word as their value.
const withValue = new Set(['--context', '-c', '-H', '--host', '--config', '-l', '--log-level', '-f', '--file',
  '-p', '--project-name', '--project-directory', '--profile', '--builder', '--manifest-path']);

function heavy(line, rules) {
  for (const words of commands(line)) {
    let i = 0;
    while (i < words.length && (/^\w+=/.test(words[i]) || ['sudo', 'time', 'env', 'nice', 'nohup', 'exec'].includes(words[i]))) i++;
    if (i >= words.length) continue;
    const program = words[i].split(/[\\/]/).pop().toLowerCase().replace(/\.(exe|cmd|bat)$/, '');
    if (!Object.hasOwn(rules, program)) continue;
    const rest = words.slice(i + 1);
    const plain = [];
    for (let j = 0; j < rest.length; j++) {
      if (withValue.has(rest[j])) j++;
      else if (!rest[j].startsWith('-')) plain.push(rest[j].toLowerCase());
    }
    for (const rule of rules[program]) {
      const hit = rule === '*' || (rule.startsWith('-')
        ? rest.includes(rule)
        : rule.split(' ').every((part, k) => plain[k] === part));
      if (hit) return rule === '*' ? program : `${program} ${rule}`;
    }
  }
  return null;
}

module.exports = { heavy };
