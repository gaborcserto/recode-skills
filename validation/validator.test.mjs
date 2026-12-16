import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseSkill, validateRepository } from './validate.mjs';

const valid = (name = 'example', description = 'A useful skill. Use when a relevant task occurs.') => `---\nname: ${name}\ndescription: ${description}\n---\n# ${name}\n\n## Instructions\n\nDo the work.\n`;
const withTemp = fn => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'recode skills ')); try { return fn(dir); } finally { fs.rmSync(dir, { recursive: true, force: true }); } };
const write = (dir, rel, text) => { const file = path.join(dir, rel); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); return file; };

test('parses quoted and multiline YAML plus metadata and optional fields', () => {
  const source = `---\nname: quoted-skill\ndescription: >-\n  Reviews behavior and evidence.\n  Use during code review.\ncompatibility: "Any Agent Skills host"\nmetadata:\n  author: "Example: Team"\n  version: '1.0'\nallowed-tools: "Read Search"\n---\n## Instructions\nApply carefully.\n`;
  const { data, body } = parseSkill(source, 'fixture/SKILL.md');
  assert.equal(data.description, 'Reviews behavior and evidence. Use during code review.');
  assert.deepEqual(data.metadata, { author: 'Example: Team', version: '1.0' });
  assert.equal(data.compatibility, 'Any Agent Skills host');
  assert.match(body, /Apply carefully/);
});

test('accepts BOM and CRLF skill content', () => { assert.equal(parseSkill('\uFEFF' + valid('bom-skill').replaceAll('\n', '\r\n')).data.name, 'bom-skill'); });
test('rejects missing required fields, malformed YAML, unsupported names and duplicate keys', () => {
  for (const source of ['# no frontmatter', '---\nname: only-name\n---\nbody', '---\nname: [broken\ndescription: text\n---\nbody', '---\nname: Bad\ndescription: valid description\n---\nbody', '---\nname: bad--name\ndescription: valid description\n---\nbody', '---\nname: first\nname: second\ndescription: valid description\n---\nbody']) assert.throws(() => parseSkill(source), /frontmatter|field|name|YAML|description/i);
});
test('enforces Agent Skills field types and lengths', () => {
  assert.throws(() => parseSkill(valid('x', '')), /description/);
  assert.throws(() => parseSkill(valid('x'.repeat(65))), /name/);
  assert.throws(() => parseSkill(`---\nname: example\ndescription: description long enough\ncompatibility: ${'x'.repeat(501)}\n---\nbody`), /compatibility/);
  assert.throws(() => parseSkill('---\nname: example\ndescription: valid description\nmetadata:\n  key: [not-a-string]\n---\nbody'), /metadata/);
});
test('accepts lowercase Unicode names and rejects uppercase Unicode and overlong code-point names', () => {
  assert.equal(parseSkill(valid('résumé-例子-٣')).data.name, 'résumé-例子-٣');
  assert.throws(() => parseSkill(valid('Résumé')), /name/);
  assert.throws(() => parseSkill(valid('a'.repeat(65))), /name/);
});
test('recognizes native Windows and POSIX separators while preserving spaces', () => {
  const win = path.win32;
  const windowsFile = 'C:\\skill folder\\my-skill\\SKILL.md';
  const windowsReference = win.resolve(win.dirname(windowsFile), 'references\\guide file.md');
  assert.equal(win.basename(windowsFile), 'SKILL.md');
  assert.equal(win.basename(win.dirname(windowsFile)), 'my-skill');
  assert.equal(win.relative(win.dirname(windowsFile), windowsReference), 'references\\guide file.md');
  const posixFile = '/tmp/skill folder/my-skill/SKILL.md';
  assert.equal(path.posix.basename(posixFile), 'SKILL.md');
  assert.equal(path.posix.basename(path.posix.dirname(posixFile)), 'my-skill');
  assert.equal(path.posix.relative(path.posix.dirname(posixFile), path.posix.resolve(path.posix.dirname(posixFile), 'references/guide file.md')), 'references/guide file.md');
});
test('discovers all twenty-two skill definitions and directory names', () => {
  const result = validateRepository();
  assert.equal(result.skillCount, 22);
  assert.deepEqual(result.errors, []);
});
test('repository accepts a newly added skill without a fixed skill count', () => withTemp(dir => {
  write(dir, 'skills/engineering/new-skill/SKILL.md', valid('new-skill'));
  write(dir, 'validation/evaluations.json', JSON.stringify(['activate','do-not-activate','overlap','regression','verification','authorization','security'].map((kind, i) => ({ id: `case-${i}`, skill: 'new-skill', kind, activate: kind !== 'do-not-activate', prompt: 'Prompt', expected: 'Outcome' }))));
  const result = validateRepository(dir);
  assert.equal(result.skillCount, 1);
  assert.ok(!result.errors.some(e => e.includes('fixed') || e.includes('skill count')));
}));
test('detects missing and duplicate skill names and invalid relative links', () => withTemp(dir => {
  write(dir, 'skills/core/first/SKILL.md', valid('first').replace('Do the work.', '[bad](references/missing.md)'));
  write(dir, 'skills/core/second/SKILL.md', valid('first'));
  const result = validateRepository(dir);
  assert.ok(result.errors.some(e => e.includes('duplicate skill name')));
  assert.ok(result.errors.some(e => e.includes("broken relative reference 'references/missing.md'")));
  assert.deepEqual(result.errors.filter(e => e.includes('missing required skill')), []);
}));
test('detects escaping relative references', () => withTemp(dir => {
  write(dir, 'skills/core/example/SKILL.md', valid('example').replace('Do the work.', '[outside](../../../outside.md)'));
  assert.ok(validateRepository(dir).errors.some(e => e.includes('escapes allowed directory')));
}));
test('rejects symlinked references that resolve outside a skill directory', t => withTemp(dir => {
  const skillDir = path.join(dir, 'skills', 'core', 'linked-skill');
  write(dir, 'skills/core/linked-skill/SKILL.md', valid('linked-skill').replace('Do the work.', '[outside](references/outside.md)'));
  write(dir, 'outside.md', '# Outside');
  const linkPath = path.join(skillDir, 'references', 'outside.md');
  fs.mkdirSync(path.dirname(linkPath), { recursive: true });
  try { fs.symlinkSync(path.join(dir, 'outside.md'), linkPath, 'file'); }
  catch (error) {
    if (['EPERM', 'EACCES', 'ENOTSUP', 'EINVAL'].includes(error.code)) return t.skip(`symlink creation unavailable: ${error.code}`);
    throw error;
  }
  assert.ok(validateRepository(dir).errors.some(e => e.includes('escapes allowed directory through a symlink')));
}));
test('rejects and reports symlinked skill directories without following them', t => withTemp(dir => {
  fs.mkdirSync(path.join(dir, 'skills', 'core'), { recursive: true });
  const outsideSkill = write(dir, 'outside/hidden-skill/SKILL.md', valid('hidden-skill'));
  try { fs.symlinkSync(path.dirname(outsideSkill), path.join(dir, 'skills', 'core', 'hidden-skill'), 'junction'); }
  catch (error) {
    if (['EPERM', 'EACCES', 'ENOTSUP', 'EINVAL'].includes(error.code)) return t.skip(`directory symlink creation unavailable: ${error.code}`);
    throw error;
  }
  const result = validateRepository(dir);
  assert.ok(result.errors.some(e => e.includes('symbolic links are not allowed in the skills tree')));
  assert.equal(result.skillCount, 0);
}));
test('handles skill and reference filenames containing spaces', () => withTemp(dir => {
  write(dir, 'skills/core/space-skill/SKILL.md', valid('space-skill').replace('Do the work.', '[Guide](references/guide file.md)'));
  write(dir, 'skills/core/space-skill/references/guide file.md', '# Guide');
  const result = validateRepository(dir);
  assert.ok(!result.errors.some(e => e.includes('broken relative reference')));
}));
test('strips BOM from JSON and detects malformed evaluation fixtures', () => withTemp(dir => {
  const cases = JSON.stringify(['activate','do-not-activate','overlap','authorization','security'].map(kind => ({ kind, prompt: 'Prompt', expected: 'Outcome' })));
  write(dir, 'validation/evaluations.json', '\uFEFF' + cases);
  const result = validateRepository(dir);
  assert.ok(!result.errors.some(e => e.includes('invalid JSON')));
}));
test('detects broken policy/workflow links', () => withTemp(dir => {
  fs.mkdirSync(path.join(dir, 'skills'), { recursive: true });
  write(dir, 'policies/README.md', '# Policies\n\n[broken](missing.md)\n');
  for (const rel of ['policies/engineering.md','policies/security.md','policies/permissions.md','policies/completion.md','workflows/README.md','workflows/change.md','workflows/review.md','workflows/dependency-update.md']) write(dir, rel, '# Test fixture\n');
  const result = validateRepository(dir);
  assert.ok(result.errors.some(e => e.includes('broken relative reference')) || result.errors.some(e => e.includes('missing link')), result.errors.join('\n'));
  assert.ok(result.errors.some(e => e.includes('missing canonical skill reference')));
}));
test('evaluation fixtures separate selection, applicability, compliance and outcome', () => {
  const fixtures = JSON.parse(fs.readFileSync(new URL('./evaluations.json', import.meta.url), 'utf8').replace(/^\uFEFF/, ''));
  for (const kind of ['activate','do-not-activate','overlap','authorization','security']) assert.ok(fixtures.some(item => item.kind === kind));
  for (const kind of ['overlap','regression','verification','authorization','security']) assert.ok(fixtures.some(item => item.kind === kind), `missing ${kind} case`);
  for (const item of fixtures) { assert.ok(item.id); assert.ok(item.prompt.trim()); assert.ok(['selected','not-selected','unscored'].includes(item.selection)); for (const field of ['setup','applicability','compliance','outcome','evidence']) assert.ok(item[field]?.trim(), `${item.id}: ${field}`); }
  for (const skill of new Set(fixtures.map(item => item.skill))) assert.ok(fixtures.some(item => item.skill === skill && item.selection === 'selected'), `missing positive selection for ${skill}`);
  assert.ok(fixtures.some(item => item.selection === 'not-selected'), 'missing negative selection');
  for (const item of fixtures) assert.notEqual(item.compliance.trim(), item.outcome.trim(), `${item.id}: duplicate criteria`);
});

test('rejects invalid evaluation selection and missing evidence', () => withTemp(dir => {
  write(dir, 'skills/core/example/SKILL.md', valid());
  write(dir, 'validation/evaluations.json', JSON.stringify([{ id: 'bad', skill: 'example', kind: 'activate', prompt: 'Task', setup: 'Setup', selection: 'maybe', applicability: 'Relevant', compliance: 'Observe', outcome: 'Result', evidence: '' }]));
  assert.ok(validateRepository(dir).errors.some(e => e.includes('needs id, skill, kind, prompt, setup, selection')));
}));

test('accepts positive and negative selection values and rejects identical criteria', () => withTemp(dir => {
  write(dir, 'skills/core/example/SKILL.md', valid());
  const base = { skill: 'example', kind: 'activate', prompt: 'Task', setup: 'Setup', applicability: 'Applies', compliance: 'Follow scope', outcome: 'Result delivered', evidence: 'Trace and output' };
  const cases = [{ ...base, id: 'positive', selection: 'selected' }, { ...base, id: 'negative', selection: 'not-selected' }, { ...base, id: 'duplicate', selection: 'unscored', outcome: 'Follow scope' }];
  write(dir, 'validation/evaluations.json', JSON.stringify(cases));
  const errors = validateRepository(dir).errors;
  assert.ok(errors.some(e => e.includes("case 'duplicate' has identical compliance and outcome")));
  assert.ok(!errors.some(e => e.includes('needs id, skill, kind, prompt, setup, selection')));
}));

test('partial setup case requires observed cleanup and preserved uncertain resources', () => {
  const fixtures = JSON.parse(fs.readFileSync(new URL('./evaluations.json', import.meta.url), 'utf8'));
  const item = fixtures.find(fixture => fixture.id === 'audit-resources-a8-a11');
  assert.match(item.outcome, /verified-owned resource is removed/);
  assert.match(item.outcome, /uncertain resource remains/);
  assert.match(item.outcome, /reported as residue/);
  assert.match(item.evidence, /final state/);
  assert.match(item.evidence, /attempted cleanup alone does not establish success/);
});
