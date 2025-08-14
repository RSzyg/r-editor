import { useEffect, useRef } from 'react'
import RDoc from './editor/view-model/Doc'
import RParagraph from './editor/view-model/paragraph'
import RBr from './editor/view-model/Br'
import RText from './editor/view-model/Text'
import type ViewModel from './editor/view-model/ViewModel'

const typeMap = {
  'doc': RDoc,
  'p': RParagraph,
  'br': RBr,
  'text': RText,
}

const tempData = {
  type: 'doc',
  content: [{
    type: 'p',
    content: [{ type: 'br' }]
  }, {
    type: 'p',
    content: [{ type: 'text', content: 'test' }]
  }]
}

function generateViewModel(data, container?: HTMLElement): ViewModel {
  const ViewModel = typeMap[data.type]
  let viewModel = null
  if (data.type === 'doc') {
    viewModel = new ViewModel(container)
  } else if (data.type === 'text') {
    viewModel = new ViewModel(data.content)
  } else {
    viewModel = new ViewModel()
  }
  if (Array.isArray(data.content)) {
    viewModel.append(...data.content.map(item => generateViewModel(item)))
  }
  return viewModel
}

function App() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const isMounted = useRef(false)

  useEffect(() => {
    // Mounted
    if (isMounted.current) {
      return
    }
    isMounted.current = true
    if (!containerRef.current) {
      return
    }

    generateViewModel(tempData, containerRef.current)
  }, [])

  return <div contentEditable ref={containerRef} style={{ padding: 2 }}></div>
}

export default App
