import { promises as fs } from 'fs';
import path from 'path';

export const metadata = {
  title: '.gitignore - Project Configuration',
  description: 'View the .gitignore file contents for this project',
};

async function getGitignoreContent() {
  try {
    const gitignorePath = path.join(process.cwd(), '.gitignore');
    const content = await fs.readFile(gitignorePath, 'utf-8');
    return content;
  } catch (error) {
    console.error('Error reading .gitignore file:', error);
    return 'Error: Could not read .gitignore file';
  }
}

export default async function GitignorePage() {
  const gitignoreContent = await getGitignoreContent();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">.gitignore</h1>
        <p className="text-muted-foreground">
          This file specifies intentionally untracked files that Git should ignore.
          Files already tracked by Git are not affected.
        </p>
      </div>

      <div className="bg-muted/50 rounded-lg border p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">File Contents</h2>
          <span className="text-sm text-muted-foreground">
            {gitignoreContent.split('\n').filter(line => line.trim() && !line.startsWith('#')).length} patterns
          </span>
        </div>

        <pre className="bg-background border rounded-md p-4 overflow-x-auto text-sm font-mono">
          <code className="text-foreground">
            {gitignoreContent.split('\n').map((line, index) => (
              <div
                key={index}
                className={`${
                  line.startsWith('#')
                    ? 'text-muted-foreground italic'
                    : line.trim() === ''
                    ? 'text-muted-foreground'
                    : 'text-foreground'
                }`}
              >
                {line || '\u00A0'}
              </div>
            ))}
          </code>
        </pre>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-3">Common Patterns Explained</h3>
          <div className="space-y-3 text-sm">
            <div>
              <code className="bg-muted px-2 py-1 rounded text-xs">node_modules/</code>
              <p className="text-muted-foreground mt-1">Dependencies installed by npm/yarn</p>
            </div>
            <div>
              <code className="bg-muted px-2 py-1 rounded text-xs">.next/</code>
              <p className="text-muted-foreground mt-1">Next.js build output</p>
            </div>
            <div>
              <code className="bg-muted px-2 py-1 rounded text-xs">.env*</code>
              <p className="text-muted-foreground mt-1">Environment variables</p>
            </div>
            <div>
              <code className="bg-muted px-2 py-1 rounded text-xs">.DS_Store</code>
              <p className="text-muted-foreground mt-1">macOS system files</p>
            </div>
          </div>
        </div>

        <div className="bg-card border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-3">Deployment Ready</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Vercel configuration present</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Next.js build configuration</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Environment variables configured</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Database and auth setup</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
