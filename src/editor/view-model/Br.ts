import ViewModel from './ViewModel'

export default class RBr extends ViewModel {
  public dom: HTMLBRElement

  constructor() {
    super()
    this.dom = document.createElement('br')
  }
}