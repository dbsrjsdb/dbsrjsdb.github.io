function escapeHtml(value: string) { return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character] ?? character); }
export function markdownToHtml(markdown: string): string {
  const lines = markdown.split(/\r?\n/); const output: string[] = []; let inList = false; let inCode = false; let codeLines: string[] = [];
  const inline = (text: string) => escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>").replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
  const closeList = () => { if (inList) { output.push("</ul>"); inList = false; } };
  for (const line of lines) {
    if (line.trim().startsWith("```")) { if (inCode) { output.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`); codeLines = []; } inCode = !inCode; continue; }
    if (inCode) { codeLines.push(line); continue; } if (!line.trim()) { closeList(); continue; }
    const heading = line.match(/^(#{1,3})\s+(.+)$/); const item = line.match(/^\s*[-*]\s+(.+)$/);
    if (heading) { closeList(); const level = heading[1].length; output.push(`<h${level}>${inline(heading[2])}</h${level}>`); }
    else if (item) { if (!inList) { output.push("<ul>"); inList = true; } output.push(`<li>${inline(item[1])}</li>`); }
    else { closeList(); output.push(`<p>${inline(line)}</p>`); }
  }
  if (inCode) output.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`); closeList(); return output.join("");
}
