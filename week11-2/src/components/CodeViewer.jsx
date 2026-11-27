import { useId, useState } from 'react'

function CodeViewer({ examples }) {
  const selectId = useId()
  const [selectedFile, setSelectedFile] = useState(examples[0]?.file ?? '')
  const selectedExample = examples.find((example) => example.file === selectedFile)

  if (examples.length === 0) return null

  return (
    <details className="code-viewer">
      <summary>View source code</summary>
      <label htmlFor={selectId}>Choose a source file</label>
      <select
        id={selectId}
        value={selectedFile}
        onChange={(event) => setSelectedFile(event.target.value)}
      >
        {examples.map((example) => (
          <option value={example.file} key={example.file}>
            {example.file}
          </option>
        ))}
      </select>
      {selectedExample && (
        <pre className="source-code">
          <code>{selectedExample.source}</code>
        </pre>
      )}
    </details>
  )
}

export default CodeViewer
