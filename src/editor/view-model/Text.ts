import ViewModel from './ViewModel'

export default class RText extends ViewModel {
  public dom: Text

  constructor(data: string) {
    super()
    this.dom = document.createTextNode(data)
  }
}