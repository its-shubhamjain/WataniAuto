import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** TypeScript only sees sdk.ts, so this catches a name added to one platform and not the other. */
const exportedNames = (file: string) => {
  const source = readFileSync(join(__dirname, file), 'utf8');
  const constants = [...source.matchAll(/export const (\w+)/g)].map((match) => match[1]);
  const reExports = [...source.matchAll(/export \{([^}]*)\}/g)].flatMap((match) =>
    match[1].split(',').map((name) => name.trim()).filter(Boolean),
  );
  return [...constants, ...reExports].sort();
};

test('web and native Firebase entries export the same names', () => {
  const web = exportedNames('sdk.ts');
  expect(web).toContain('signInWithEmailAndPassword');
  expect(exportedNames('sdk.native.ts')).toEqual(web);
});
