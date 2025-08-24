import { Component } from "react";
import type { ChangeEvent, FormEvent } from "react";

interface State {
  productId: string;
  productName: string;
  price: string;
  quantity: string;
}

class Ex5 extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      productId: "",
      productName: "",
      price: "",
      quantity: "",
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({
      [e.target.name]: e.target.value,
    } as unknown as Pick<State, keyof State>);
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const product = {
      id: this.state.productId,
      name: this.state.productName,
      price: Number(this.state.price),
      quantity: Number(this.state.quantity),
    };
    console.log("Đối tượng product:", product);
  };

  render() {
    return (
      <div>
        <h2>Product Form</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Mã sản phẩm: </label>
            <input
              type="text"
              name="productId"
              value={this.state.productId}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Tên sản phẩm: </label>
            <input
              type="text"
              name="productName"
              value={this.state.productName}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Giá: </label>
            <input
              type="number"
              name="price"
              value={this.state.price}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Số lượng: </label>
            <input
              type="number"
              name="quantity"
              value={this.state.quantity}
              onChange={this.handleChange}
            />
          </div>
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}

export default Ex5;