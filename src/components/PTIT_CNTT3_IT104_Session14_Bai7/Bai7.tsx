import { Component, type ChangeEvent, type FormEvent, createRef } from "react";

interface State {
  studentName: string;
  email: string;
  password: string;
  address: string;
  message: string;
}

class RegisterForm extends Component<object, State> {
  studentNameRef = createRef<HTMLInputElement>();

  constructor(props: object) {
    super(props);
    this.state = {
      studentName: "",
      email: "",
      password: "",
      address: "",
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
    const { studentName, email, password, address } = this.state;

    if (!studentName || !email || !password) {
      this.setState({ message: "Vui lòng nhập đầy đủ thông tin bắt buộc!" });
      return;
    }

    interface User {
      studentName: string;
      email: string;
      password: string;
      address: string;
    }

    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");

    const emailExists = users.some((user: User) => user.email === email);
    if (emailExists) {
      this.setState({ message: "Email đã tồn tại, vui lòng nhập email khác!" });
      return;
    }

    const newUser = { studentName, email, password, address };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    this.setState({
      studentName: "",
      email: "",
      password: "",
      address: "",
      message: "Đăng ký tài khoản thành công",
    });

    if (this.studentNameRef.current) {
      this.studentNameRef.current.focus();
    }
  };

  render() {
    return (
      <div style={{ width: "300px", margin: "auto" }}>
        <h2>Đăng ký tài khoản</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <input
              ref={this.studentNameRef}
              type="text"
              name="studentName"
              placeholder="Tên sinh viên"
              value={this.state.studentName}
              onChange={this.handleChange}
            />
          </div>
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
          <div>
            <input
              type="text"
              name="address"
              placeholder="Địa chỉ"
              value={this.state.address}
              onChange={this.handleChange}
            />
          </div>
          <button type="submit">Đăng ký</button>
        </form>
        {this.state.message && <p>{this.state.message}</p>}
      </div>
    );
  }
}

export default RegisterForm;