import { FootprintDivider } from "./Illustrations";

function FootprintDividerWrapper({ id }) {
  return (
    <div className="article-section-divider" key={`fpd-${id}`}>
      <FootprintDivider />
    </div>
  );
}

function renderInline(line, baseKey) {
  const parts = line.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? <strong key={`${baseKey}-s-${idx}`}>{part}</strong> : part
  );
}

export function MarkdownContent({ content, sectionDividers = false }) {
  const lines = content.trim().split("\n");
  const elements = [];
  let key = 0;
  let sectionCount = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("## ")) {
      if (sectionDividers && sectionCount > 0) {
        elements.push(<FootprintDividerWrapper id={key++} />);
      }
      sectionCount++;
      elements.push(<h2 key={key++}>{line.slice(3)}</h2>);
    } else if (line.startsWith("### ")) {
      elements.push(<h3 key={key++}>{line.slice(4)}</h3>);
    } else if (line.startsWith("- **")) {
      const match = line.match(/^- \*\*(.+?)\*\*\s*[—–-]?\s*(.*)/);
      if (match) {
        elements.push(
          <li key={key++}>
            <strong>{match[1]}</strong>
            {match[2] ? ` — ${match[2]}` : ""}
          </li>
        );
      } else {
        elements.push(<li key={key++}>{line.slice(2)}</li>);
      }
    } else if (line.startsWith("- ")) {
      elements.push(<li key={key++}>{line.slice(2)}</li>);
    } else if (/^\d+\. /.test(line)) {
      elements.push(<li key={key++}>{line.replace(/^\d+\. /, "")}</li>);
    } else if (line.trim() === "") {
      // skip
    } else {
      elements.push(<p key={key++}>{renderInline(line, key)}</p>);
    }
  }

  const wrapped = [];
  let listBuffer = [];
  for (const el of elements) {
    if (el.type === "li") {
      listBuffer.push(el);
    } else {
      if (listBuffer.length) {
        wrapped.push(<ul key={key++}>{listBuffer}</ul>);
        listBuffer = [];
      }
      wrapped.push(el);
    }
  }
  if (listBuffer.length) wrapped.push(<ul key={key++}>{listBuffer}</ul>);

  return <>{wrapped}</>;
}
