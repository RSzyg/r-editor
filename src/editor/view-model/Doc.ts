import ViewModel from './ViewModel'

export default class RDoc extends ViewModel {
  public dom: HTMLDivElement

  constructor(container?: HTMLDivElement) {
    super()
    this.dom = container || document.createElement('div')
  }
}