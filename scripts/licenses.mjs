// Writes dist/THIRD_PARTY_LICENSES.txt: the license of every package inside
// the bundle, using the list of bundled files esbuild writes to dist/meta.json.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const meta = JSON.parse(readFileSync('dist/meta.json', 'utf8'));

// Work out which package folder each bundled file came from.
const packageDirs = new Set();
for (const file of Object.keys(meta.inputs)) {
  if (!file.includes('node_modules/')) continue;
  const start = file.lastIndexOf('node_modules/') + 'node_modules/'.length;
  const parts = file.slice(start).split('/');
  const name = parts[0].startsWith('@') ? `${parts[0]}/${parts[1]}` : parts[0];
  packageDirs.add(file.slice(0, start) + name);
}

const sections = [];
for (const dir of [...packageDirs].sort()) {
  const pkg = JSON.parse(readFileSync(`${dir}/package.json`, 'utf8'));
  const licenseFiles = readdirSync(dir)
    .filter((f) => /^(licen[cs]e|copying)/i.test(f))
    .map((f) => `${dir}/${f}`);
  // Some packages leave out their license file, so Crumbs keeps a copy in licenses/.
  const savedCopy = `licenses/${pkg.name.replace('/', '__')}.txt`;
  if (licenseFiles.length === 0 && existsSync(savedCopy)) licenseFiles.push(savedCopy);
  // Stop the build rather than ship a package without its license notice.
  if (licenseFiles.length === 0) throw new Error(`No license file found for ${pkg.name} in ${dir} or licenses/`);
  const text = licenseFiles.map((path) => readFileSync(path, 'utf8').trim()).join('\n\n');
  sections.push(`${pkg.name} ${pkg.version} (${pkg.license})\n\n${text}`);
}

const header = 'Crumbs includes code from these packages. Their licenses follow.\n\n';
writeFileSync('dist/THIRD_PARTY_LICENSES.txt', header + sections.join('\n\n---\n\n') + '\n');
console.log(`Wrote licenses for ${sections.length} packages.`);
