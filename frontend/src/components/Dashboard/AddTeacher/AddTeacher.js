import React from "react";
import { connect } from "react-redux";
import { Link, Navigate } from "react-router-dom";
import Alert from "../../../services/alert";
import Auth from "../../../services/Auth";
import { getAdminDetails } from "../../../redux/actions/loginAction";
import "./AddTeacher.css";
import axios from "axios";
import apis from "../../../services/Apis";

class AddTeacher extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      email: "",
      password: "",
      confirmpassword: ""
    };
  }

  inputHandler = (event) => {
    this.setState({
      [event.target.name]: event.target.value // no need for ...this.state
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    if (this.state.confirmpassword !== this.state.password) {
      Alert("error", "Invalid Input", "Confirm Password does not match");
      return;
    }

    axios
      .post(
        `${apis.BASE}${apis.ADD_TEACHER}`,
        {
          username: this.state.name,
          email: this.state.email,
          password: this.state.password
        },
        {
          headers: {
            Authorization: `Bearer ${Auth.retriveToken()}` // Fixed template literal
          }
        }
      )
      .then((response) => {
        if (response.data.success) {
          Alert("info", "Success", response.data.message);
          this.setState({ name: "", email: "", password: "", confirmpassword: "" });
        } else {
          Alert("error", "Failed", response.data.message);
        }
      })
      .catch((error) => {
        Alert("error", "Error", error.message || "Something went wrong");
      });
  };

  render() {
    if (!Auth.retriveToken() || Auth.retriveToken() === "undefined") {
      return <Navigate to="/" />;
    } else if (!this.props.user.isLoggedIn) {
      this.props.getAdminDetails();
      return <div></div>;
    }

    return (
      <div className="form-wrapper">
        <form onSubmit={this.handleSubmit} className="form-class">
          <h2>Add Teacher</h2>

          <div className="form-row">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={this.state.name}
              onChange={this.inputHandler}
              placeholder="Enter name"
              required
            />
          </div>

          <div className="form-row">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={this.state.email}
              onChange={this.inputHandler}
              placeholder="Enter email"
              required
            />
          </div>

          <div className="form-row">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={this.state.password}
              onChange={this.inputHandler}
              placeholder="Enter password"
              required
            />
          </div>

          <div className="form-row">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmpassword"
              value={this.state.confirmpassword}
              onChange={this.inputHandler}
              placeholder="Confirm password"
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Add Teacher
          </button>
          <Link className="linkbtn back-btn" to="/home">
            Back
          </Link>
        </form>
      </div>
    );
  }
}

const mapStateToProps = (state) => ({
  user: state.user
});

export default connect(mapStateToProps, { getAdminDetails })(AddTeacher);
