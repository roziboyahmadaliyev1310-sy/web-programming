import { useState } from 'react'
import CodeViewer from './CodeViewer.jsx'
import SelfChecker from './SelfChecker.jsx'
import gallerySource from './Task4.jsx?raw'
import portfolioPhoto from '../../../week10/portfolio/public/images/portfolio-photo.jpg'

const galleryItems = [
  { id: 'portfolio', label: 'My Portfolio', icon: '◉', description: 'Personal portfolio and profile', image: portfolioPhoto },
  { id: 'ui', label: 'UI', icon: '▦', description: 'Interface concepts' },
  { id: 'brand', label: 'Brand', icon: '✳', description: 'Visual identity studies' },
  { id: 'code', label: 'Code', icon: '⌘', description: 'Web development work' },
  { id: 'motion', label: 'Motion', icon: '✦', description: 'Motion experiments' },
  { id: 'research', label: 'Research', icon: '⌕', description: 'Research projects' },
  { id: 'story', label: 'Story', icon: '▤', description: 'Writing and storytelling' },
]

function Task4() {
  const [selectedId, setSelectedId] = useState('portfolio')
  const selected = galleryItems.find((item) => item.id === selectedId)

  return (
    <div className="task-content">
      <div className="section-heading">
        <div><p className="eyebrow">TASK 4</p><h2>Portfolio Gallery</h2></div>
        <p className="student-count">{selected.label} selected</p>
      </div>
      <p className="task-explanation">Choose a gallery tile to update the featured project. The portfolio tile uses the local portfolio image.</p>
      <div className="portfolio-gallery" data-gallery-selected={selected.id}>
        <div className="gallery-grid" aria-label="Portfolio categories">
          {galleryItems.map((item) => (
            <button className={`gallery-item${selectedId === item.id ? ' is-selected' : ''}`} type="button" key={item.id} data-gallery-item={item.id} aria-pressed={selectedId === item.id} onClick={() => setSelectedId(item.id)}>
              {item.image ? <img src={item.image} alt="Portfolio portrait" /> : <span className="gallery-icon" aria-hidden="true">{item.icon}</span>}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
        <article className="gallery-featured" data-gallery-featured={selected.id}>
          {selected.image ? <img src={selected.image} alt="Ruziboy’s portfolio portrait" /> : <div className="gallery-featured-placeholder" aria-hidden="true">{selected.icon}</div>}
          <div>
            <p className="eyebrow">FEATURED WORK</p>
            <h3>{selected.id === 'portfolio' ? 'Ruziboy’s Portfolio' : selected.label}</h3>
            <p>{selected.id === 'portfolio' ? 'My personal portfolio, featuring my projects and profile.' : selected.description}</p>
            {selected.id === 'portfolio' && <p className="portfolio-project-links"><a href="https://github.com/roziboyahmadaliyev1310-sy/web-programming/tree/main/week11-2" target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://roziboyahmadaliyev1310-sy.github.io/web-programming/week11-2/dist/index.html" target="_blank" rel="noopener noreferrer">Live app</a></p>}
          </div>
        </article>
      </div>
      <SelfChecker taskId="task-4" gallerySource={gallerySource} />
      <CodeViewer examples={[{ file: 'Task4.jsx', source: gallerySource }]} />
    </div>
  )
}

export default Task4
