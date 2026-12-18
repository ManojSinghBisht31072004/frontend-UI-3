export function downloadTextAsFile(fileName: string, title: string, lines: string[]): void {
  const header = `EduDev Live — ${title}\nGenerated: ${new Date().toLocaleDateString()}\n${'='.repeat(48)}\n\n`;
  const body = lines.join('\n');
  const blob = new Blob([header + body], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName.endsWith('.pdf') ? fileName.replace(/\.pdf$/, '.txt') : fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
