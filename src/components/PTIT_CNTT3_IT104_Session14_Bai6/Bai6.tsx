import { Component, type ChangeEvent, type FormEvent } from "react";

interface State {
  gender: string;
}

class GenderForm extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      gender: "",
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({
      gender: e.target.value,
    });
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (this.state.gender) {
      alert("Giới tính: " + this.state.gender);
      console.log("Giới tính:", this.state.gender);
    } else {
      alert("Vui lòng chọn giới tính!");
    }
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h3>Giới tính: {this.state.gender}</h3>
        <div>
          <label>
            <input
              type="radio"
              name="gender"
              value="Nam"
              checked={this.state.gender === "Nam"}
              onChange={this.handleChange}
            />
            Nam
          </label>
        </div>
        <div>
          <label>
            <input
              type="radio"
              name="gender"
              value="Nữ"
              checked={this.state.gender === "Nữ"}
              onChange={this.handleChange}
            />
            Nữ
          </label>
        </div>
        <div>
          <label>
            <input
              type="radio"
              name="gender"
              value="Khác"
              checked={this.state.gender === "Khác"}
              onChange={this.handleChange}
            />
            Khác
          </label>
        </div>
        <button type="submit">Submit</button>
      </form>
    );
  }
}

export default GenderForm;