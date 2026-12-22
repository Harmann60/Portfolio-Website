// Real entry files keep shared project links working on static hosts and refreshes.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { projects } from '../src/data/portfolio.js';

const shell = await readFile('dist/index.html', 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

for (const project of [null, ...projects]) {
  const path = project ? 'work/' + project.slug : 'work';
  const title = (project?.title || 'Work') + ' — Harman Jassal';
  const description = project?.summary || 'Explore Harman Jassal’s projects, watch the demos and read the engineering case studies.';
  const page = shell
    .replace(/<title>.*?<\/title>/, '<title>' + escape(title) + '</title>')
    .replace(/<meta name="description".*?\/>/, '<meta name="description" content="' + escape(description) + '" />')
    .replace(/<link rel="preload"[^>]+>/, '');
  await mkdir('dist/' + path, { recursive: true });
  await writeFile('dist/' + path + '/index.html', page);
}
