function isTextNode(node: HTMLElement | Text): node is Text {
  return node.nodeType === node.TEXT_NODE
}

export default abstract class ViewModel {
  public parent: ViewModel | null = null
  public children: ViewModel[] = []

  public abstract dom: HTMLElement | Text

  constructor() {}

  public append(...viewModelList: ViewModel[]) {
    this.children.push(...viewModelList)
    if (isTextNode(this.dom)) {
      return
    }
    this.dom.append(...viewModelList.map(viewModel => viewModel.dom))
  }

  get textContent(): string {
    if (isTextNode(this.dom)) {
      return this.dom.textContent
    }
    return this.children.reduce((fullContent, child) => fullContent + child.textContent, '')
  }
}