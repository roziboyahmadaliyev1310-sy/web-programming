import CodeViewer from './CodeViewer.jsx'
import ProductBoard from './ProductBoard.jsx'
import SelfChecker from './SelfChecker.jsx'
import productBoardSource from './ProductBoard.jsx?raw'
import productCardSource from './ProductCard.jsx?raw'

function Task3() {
  return (
    <div className="task-content">
      <div className="section-heading">
        <div>
          <p className="eyebrow">TASK 3</p>
          <h2>Product Card Challenge</h2>
        </div>
      </div>
      <p className="task-explanation">
        The parent keeps the six product records in state. Each ProductCard
        receives its values and a callback for toggling stock.
      </p>
      <ProductBoard />
      <SelfChecker
        taskId="task-3"
        productCardSource={productCardSource}
      />
      <CodeViewer
        examples={[
          { file: 'ProductCard.jsx', source: productCardSource },
          { file: 'ProductBoard.jsx', source: productBoardSource },
        ]}
      />
    </div>
  )
}

export default Task3
