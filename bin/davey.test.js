import { describe, it, expect } from 'vitest';
import { run } from './davey.js';

const io = files => f => files[f ?? '-'];

describe('davey command line', () => {
  it('draws typed lines and round-trips them through a project', () => {
    const typed = { '-': '"Email"  [Go]' };
    expect(run(['draw'], io(typed)).out).toBe('  [ Email_________ ]  [ Go ]');
    const project = run(['project'], io(typed)).out;
    expect(run(['lines', 'p.json'], io({ 'p.json': project })).out).toBe('"Email"  [Go]');
    expect(run(['text', 'p.json', '--markdown'], io({ 'p.json': project })).out).toMatch(/^```/);
  });

  it('lints overlaps and parts off the grid', () => {
    const el = (col, row) => ({ presetId: 'button', label: 'Button', template: ['[ OK ]'], col, row });
    const p = JSON.stringify({ blockprint: 1, cols: 20, rows: 5, elements: [el(0, 0), el(2, 0), el(18, 4)] });
    const r = run(['lint', 'p.json'], io({ 'p.json': p }));
    expect(r.code).toBe(1);
    expect(r.out.split('\n')).toHaveLength(2);
    expect(run(['nope'], io({})).code).toBe(2);
  });

  it('writes a deck named after the file', () => {
    const p = run(['project'], io({ '-': '[Go]' })).out;
    expect(run(['deck', 'pitch.json'], io({ 'pitch.json': p })).out).toContain('<title>pitch</title>');
  });

  it('exports React and SwiftUI named after the file', () => {
    const p = run(['project'], io({ '-': '[Go]' })).out;
    expect(run(['react', 'sign-in.json'], io({ 'sign-in.json': p })).out).toContain('export default function SignIn()');
    expect(run(['swiftui', 'sign-in.json'], io({ 'sign-in.json': p })).out).toContain('struct SignInView: View');
  });
});

describe('check README wireframes', () => {
  it('passes closed boxes and reports one that does not close, with its line', () => {
    const md = '# App\n\n```\n┌────┐\n│ OK │\n└────┘\n```\n\ntext\n\n```text\n┌────┐\n│ OK\n└────┘\n```\n';
    const r = run(['check', 'README.md'], f => ({ 'README.md': md })[f]);
    expect(r.code).toBe(1);
    expect(r.out).toBe('README.md:12:1 box does not close');
    expect(run(['check', 'a.md'], () => '```\n┌─┐\n└─┘\n```').out).toBe('ok, 1 file');
  });
});

describe('the installed command', () => {
  it('runs through a link, the way npm and npx start it', async () => {
    const { mkdtempSync, symlinkSync } = await import('node:fs');
    const { tmpdir } = await import('node:os');
    const { join } = await import('node:path');
    const { execFileSync } = await import('node:child_process');
    const link = join(mkdtempSync(join(tmpdir(), 'davey-')), 'davey');
    symlinkSync(join(import.meta.dirname, 'davey.js'), link);
    expect(execFileSync(process.execPath, [link, 'draw'], { input: '[Go]\n', encoding: 'utf8' })).toContain('[ Go ]');
  });
});
