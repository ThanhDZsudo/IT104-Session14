import { Component, type ChangeEvent, type FormEvent } from "react";

interface State {
  email: string;
  password: string;
  message: string;
}

interface User {
  email: string;
  password: string;
}

class LoginForm extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      email: "",
      password: "",
      message: "",
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({
      [e.target.name]: e.target.value,
    } as unknown as Pick<State, keyof State>);
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { email, password } = this.state;

    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");

    const userFound = users.find(
      (user: User) => user.email === email && user.password === password
    );

    if (userFound) {
      this.setState({ message: "Đăng nhập thành công" });
    } else {
      this.setState({ message: "Đăng nhập thất bại" });
    }
  };

  render() {
    return (
      <div style={{ width: "300px", margin: "auto" }}>
        <h2>Đăng nhập tài khoản</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={this.state.email}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <input
              type="password"
              name="password"
              placeholder="Mật khẩu"
              value={this.state.password}
              onChange={this.handleChange}
            />
          </div>
          <button type="submit">Đăng nhập</button>
        </form>
        {this.state.message && <p>{this.state.message}</p>}
      </div>
    );
  }
}

export default LoginForm;