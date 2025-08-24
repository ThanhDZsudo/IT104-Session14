import { Component } from 'react'

type propsType={
    id?:number
}
type stateType={
    name?: string
}
export default class Bai1 extends Component<propsType,stateType> {
    constructor(props: propsType){
        super(props)
        this.state={
            name: "Nguyễn Tiến Thành"
        }
    }
  render() {
    return (
      <>
      <h1>Họ Và Tên: {this.state.name}</h1>
      </>
    )
  }
}