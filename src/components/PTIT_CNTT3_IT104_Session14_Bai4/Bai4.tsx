import { Component } from "react";

interface State {
  slogan: string;
}

export default class Slogan extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      slogan: "Học code để đi làm",
    };
  }

  changeSlogan = () => {
    this.setState({
      slogan: "Học code sẽ thành công. Cố lên!!!",
    });
  };

  shouldComponentUpdate(nextProps: object, nextState: State,){
      console.log("State mới : ", nextState.slogan);
      return false
  }
  render() {
    return <div>
        <h1>{this.state.slogan}</h1>
        <button onClick={this.changeSlogan}>Change state</button>
    </div>;
  }
}