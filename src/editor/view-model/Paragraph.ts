import ViewModel from './ViewModel'

export default class RParagraph extends ViewModel {
  public dom: HTMLParagraphElement

  constructor() {
    super()
    this.dom = document.createElement('p')
  }
}