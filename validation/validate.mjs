import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skillDirectories = new Set([
  'skills/core', 'skills/quality', 'skills/agent-engineering', 'skills/languages', 'skills/frameworks', 'skills/engineering',
]);

export function readText(filePath) {
  return fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '');
}

export function parseSkill(content, fileLabel = 'SKILL.md') {
  const source = content.replace(/^\uFEFF/, '');
  const match = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) throw new Error(`${fileLabel}: missing YAML frontmatter block`);
  let data;
  try {
    data = YAML.parse(match[1], { uniqueKeys: true, strict: true });
  } catch (error) {
    const reason = error?.message ?? String(error);
    throw new Error(`${fileLabel}: malformed YAML frontmatter: ${reason}`);
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error(`${fileLabel}: frontmatter must be a YAML mapping`);
  }
  const allowed = new Set(['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools']);
  for (const key of Object.keys(data)) if (!allowed.has(key)) throw new Error(`${fileLabel}: unsupported frontmatter field '${key}'`);
  if (typeof data.name !== 'string' || !data.name) throw new Error(`${fileLabel}: required field 'name' must be a non-empty string`);
  const nameParts = data.name.split('-');
  const validNameCharacters = nameParts.every(part => part && Array.from(part).every(character => /[\p{L}\p{N}]/u.test(character) && character === character.toLowerCase()));
  if (Array.from(data.name).length > 64 || !validNameCharacters || data.name.startsWith('-') || data.name.endsWith('-') || data.name.includes('--')) {
    throw new Error(`${fileLabel}: name must be 1-64 lowercase Unicode letters or numbers, separated by single hyphens`);
  }
  if (typeof data.description !== 'string' || !data.description.trim() || data.description.length > 1024) {
    throw new Error(`${fileLabel}: description must be a non-empty string of at most 1024 characters`);
  }
  if (data.license !== undefined && typeof data.license !== 'string') throw new Error(`${fileLabel}: license must be a string`);
  if (data.compatibility !== undefined && (typeof data.compatibility !== 'string' || !data.compatibility.trim() || data.compatibility.length > 500)) {
    throw new Error(`${fileLabel}: compatibility must be a non-empty string of at most 500 characters`);
  }
  if (data.metadata !== undefined && (!data.metadata || typeof data.metadata !== 'object' || Array.isArray(data.metadata) || Object.values(data.metadata).some(v => typeof v !== 'string'))) {
    throw new Error(`${fileLabel}: metadata must be a mapping of string keys to string values`);
  }
  if (data['allowed-tools'] !== undefined && typeof data['allowed-tools'] !== 'string') throw new Error(`${fileLabel}: allowed-tools must be a space-separated string`);
  return { data, body: source.slice(match[0].length) };
}

function portablePath(value) { return value.split(path.sep).join('/'); }
function isInside(basePath, targetPath) {
  const relative = path.relative(basePath, targetPath);
  return relative === '' || (relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative));
}
function checkLinks(filePath, text, errors, baseDirectory = path.dirname(filePath)) {
  for (const match of text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    const href = match[1].trim();
    if (/^(?:https?:|mailto:|#)/i.test(href)) continue;
    const targetPath = href.split('#')[0].split('?')[0];
    if (!targetPath) continue;
    const resolved = path.resolve(baseDirectory, targetPath);
    if (!isInside(path.resolve(baseDirectory), resolved)) {
      errors.push(`${portablePath(path.relative(root, filePath))}: relative reference escapes allowed directory: ${href}`);
      continue;
    }
    try {
      const realBase = fs.realpathSync(baseDirectory);
      const realTarget = fs.realpathSync(resolved);
      if (!isInside(realBase, realTarget)) {
        errors.push(`${portablePath(path.relative(root, filePath))}: relative reference escapes allowed directory through a symlink: ${href}`);
      }
    } catch {
      errors.push(`${portablePath(path.relative(root, filePath))}: broken relative reference '${href}'`);
    }
  }
}
function walk(dir, errors, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isSymbolicLink()) errors.push(`${portablePath(path.relative(root, fullPath))}: symbolic links are not allowed in the skills tree`);
    else if (entry.isDirectory()) walk(fullPath, errors, out);
    else if (entry.isFile() && entry.name === 'SKILL.md') out.push(fullPath);
  }
  return out;
}

export function validateRepository(repoRoot = root) {
  const errors = [];
  const skillRoot = path.join(repoRoot, 'skills');
  if (!fs.existsSync(skillRoot)) return { errors: [`missing skills directory: ${skillRoot}`], skillCount: 0 };
  const skillFiles = walk(skillRoot, errors);
  const names = new Map();
  const categoryCounts = new Map();
  for (const filePath of skillFiles) {
    const rel = portablePath(path.relative(repoRoot, filePath));
    const directoryName = path.basename(path.dirname(filePath));
    const category = portablePath(path.relative(skillRoot, path.dirname(path.dirname(filePath))));
    categoryCounts.set(category, (categoryCounts.get(category) ?? 0) + 1);
    let parsed;
    try { parsed = parseSkill(readText(filePath), rel); }
    catch (error) { errors.push(error.message); continue; }
    const { data, body } = parsed;
    if (data.name !== directoryName) errors.push(`${rel}: name '${data.name}' must match skill directory '${directoryName}'`);
    if (names.has(data.name)) errors.push(`${rel}: duplicate skill name '${data.name}' also found in ${names.get(data.name)}`);
    else names.set(data.name, rel);
    if (!body.trim()) errors.push(`${rel}: skill instructions body is empty`);
    if (!body.includes('## Instructions')) errors.push(`${rel}: missing '## Instructions' section`);
    checkLinks(filePath, body, errors);
  }
  for (const [category, count] of categoryCounts) if (!skillDirectories.has(`skills/${category}`)) errors.push(`unexpected skill category 'skills/${category}'`);

  const listedFiles = [
    'README.md', 'CONTRIBUTING.md', 'AGENTS.md', 'CHANGELOG.md', 'PROVENANCE.md', 'validation/README.md',
    'policies/README.md', 'policies/engineering.md', 'policies/security.md', 'policies/permissions.md', 'policies/completion.md',
    'workflows/README.md', 'workflows/change.md', 'workflows/review.md', 'workflows/dependency-update.md',
    'workflows/multi-model-review.md', 'workflows/pull-request.md', 'workflows/pr-monitoring.md', 'workflows/continuation.md',
  ];
  for (const rel of listedFiles) {
    const filePath = path.join(repoRoot, rel);
    if (!fs.existsSync(filePath)) errors.push(`missing repository resource '${rel}'`);
    else checkLinks(filePath, readText(filePath), errors);
  }
  const policyReadme = path.join(repoRoot, 'policies/README.md');
  const workflowReadme = path.join(repoRoot, 'workflows/README.md');
  for (const [filePath, refs] of [[policyReadme, ['engineering.md', 'security.md', 'permissions.md', 'completion.md']], [workflowReadme, ['change.md', 'review.md', 'dependency-update.md']]]) {
    if (fs.existsSync(filePath)) { const content = readText(filePath); for (const ref of refs) if (!content.includes(`(${ref})`)) errors.push(`${portablePath(path.relative(repoRoot, filePath))}: missing link to '${ref}'`); }
  }
  const workflowRequirements = new Map([
    ['workflows/change.md', ['planning-and-architecture', 'readability', 'debugging', 'testing-strategy', 'testing', 'engineering-workflow', 'verification']],
    ['workflows/review.md', ['code-review', 'security-review', 'accessibility', 'verification']],
    ['workflows/dependency-update.md', ['dependencies', 'ci-cd', 'security-review', 'planning-and-architecture', 'testing', 'verification']],
  ]);
  for (const [rel, ids] of workflowRequirements) {
    const filePath = path.join(repoRoot, rel);
    if (!fs.existsSync(filePath)) continue;
    const body = readText(filePath);
    for (const id of ids) if (!body.includes(`\`${id}\``)) errors.push(`${rel}: missing canonical skill reference '${id}'`);
  }
  const evalPath = path.join(repoRoot, 'validation/evaluations.json');
  if (fs.existsSync(evalPath)) {
    try {
      const cases = JSON.parse(readText(evalPath));
      const required = ['activate', 'do-not-activate', 'overlap', 'regression', 'verification', 'authorization', 'security'];
      if (!Array.isArray(cases) || cases.length === 0) errors.push('validation/evaluations.json: expected a non-empty array');
      else {
        const seenIds = new Set();
        for (const [index, item] of cases.entries()) {
          const nonempty = value => typeof value === 'string' && value.trim();
          if (!item || !nonempty(item.id) || !nonempty(item.prompt) || !nonempty(item.kind) || !nonempty(item.skill) || !nonempty(item.setup) || !nonempty(item.applicability) || !nonempty(item.compliance) || !nonempty(item.outcome) || !nonempty(item.evidence) || !['selected', 'not-selected', 'unscored'].includes(item.selection)) {
            errors.push(`validation/evaluations.json: case ${index + 1} needs id, skill, kind, prompt, setup, selection, applicability, compliance, outcome and evidence`);
            continue;
          }
          if (seenIds.has(item.id)) errors.push(`validation/evaluations.json: duplicate case id '${item.id}'`);
          seenIds.add(item.id);
          if (!names.has(item.skill)) errors.push(`validation/evaluations.json: case '${item.id}' names unknown skill '${item.skill}'`);
          if (item.compliance.trim() === item.outcome.trim()) errors.push(`validation/evaluations.json: case '${item.id}' has identical compliance and outcome`);
        }
        for (const kind of required) if (!cases.some(item => item?.kind === kind)) errors.push(`validation/evaluations.json: missing evaluation category '${kind}'`);
      }
    } catch (error) { errors.push(`validation/evaluations.json: invalid JSON: ${error.message}`); }
  } else errors.push('missing validation/evaluations.json');
  return { errors, skillCount: skillFiles.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = validateRepository();
  if (result.errors.length) { console.error(result.errors.join('\n')); process.exitCode = 1; }
  else console.log(`Validated ${result.skillCount} skills, policies, workflows, local links, and evaluation fixtures.`);
}
