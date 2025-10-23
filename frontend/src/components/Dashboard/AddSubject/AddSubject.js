import React from "react";
import { connect } from "react-redux";
import { Link, Navigate } from "react-router-dom";
import Alert from "../../../services/alert";
import Auth from "../../../services/Auth";
import { getAdminDetails } from "../../../redux/actions/loginAction";
import "./AddSubject.css";
import axios from "axios";
import apis from "../../../services/Apis";

class AddSubject extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      email: ""
    };
  }

  inputHandler = (event) => {
    this.setState({
      [event.target.name]: event.target.value
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    axios
      .post(
        `${apis.BASE}${apis.ADD_SUBJECT}`,
        {
          name: this.state.name,
          email: this.state.email
        },
        {
          headers: {
            Authorization: `Bearer ${Auth.retriveToken()}` // Fixed template literal syntax
          }
        }
      )
      .then((response) => {
        if (response.data.success) {
          Alert("info", "Success", response.data.message);
          this.setState({ name: "", email: "" });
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
          <h2>Add Subject</h2>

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

          <button type="submit" className="submit-btn">
            Add Subject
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

export default connect(mapStateToProps, { getAdminDetails })(AddSubject);
