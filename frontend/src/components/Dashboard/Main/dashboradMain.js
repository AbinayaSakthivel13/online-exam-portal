import { withStyles } from "@material-ui/core/styles";
import React from "react";
import { connect } from "react-redux";
import { Link, Navigate } from "react-router-dom";
import { logoutUser, getAdminDetails } from "../../../redux/actions/loginAction";
import { getDashboardCount } from "../../../redux/actions/dashboardDetails";
import Auth from "../../../services/Auth";
import { HomepageHeader } from "../../basic/header/header";
import logoImg from "../../basic/Homepage/main.jpg";
import TeacherImg from "../teacher.png";
import StudentImg from "../student.jfif";
import SubjectImg from "../subject.jfif";
import TeacherTable from "../teacherTable/teacherTable";
import SubjectTable from "../subjectTable/subjectTable";
import StudentTable from "../studentTable/studentTable";
import { Grid, Button, Box, Typography, Paper } from "@material-ui/core";

const useStyles = (theme) => ({
  root: {
    padding: theme.spacing(4),
    backgroundColor: "#f5f7fa",
    minHeight: "100vh",
  },
  headerBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1976d2",
    padding: theme.spacing(2),
    color: "white",
    borderRadius: "8px",
  },
  logoutBtn: {
    backgroundColor: "#fff",
    color: "#1976d2",
    "&:hover": {
      backgroundColor: "#e3f2fd",
    },
  },
  section: {
    marginTop: theme.spacing(4),
    padding: theme.spacing(3),
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0px 3px 10px rgba(0,0,0,0.1)",
  },
  sectionHeader: {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(2),
  },
  sectionImage: {
    width: "60px",
    height: "60px",
    borderRadius: "8px",
    objectFit: "cover",
  },
  sectionActions: {
    marginTop: theme.spacing(2),
    display: "flex",
    gap: theme.spacing(2),
  },
  tableContainer: {
    marginTop: theme.spacing(4),
  },
  linkBtn: {
    textDecoration: "none",
    color: "inherit",
  },
});

class DashboardMain extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.expand = "none";
  }

  logout(obj) {
    obj.props.logoutUser();
    obj.forceUpdate();
  }

  handleTableExpand(type) {
    this.expand = this.expand === type ? "none" : type;
    this.forceUpdate();
  }

  render() {
    const { classes } = this.props;

    if (!Auth.retriveToken() || Auth.retriveToken() === "undefined") {
      return <Navigate to="/" />;
    } else if (!this.props.user.isLoggedIn) {
      this.props.getAdminDetails();
      return <div></div>;
    } else {
      if (!this.props.dashboardDetails.retrived) {
        this.props.getDashboardCount();
      }

      let tableView;
      if (this.expand === "Teacher") {
        tableView = <TeacherTable />;
      } else if (this.expand === "Student") {
        tableView = <StudentTable />;
      } else if (this.expand === "Subject") {
        tableView = <SubjectTable />;
      }

      return (
        <Box className={classes.root}>
          {/* HEADER */}
          <div className={classes.headerBar}>
            <Typography variant="h5" style={{ fontWeight: 600 }}>
              Exam Portal - Admin Dashboard
            </Typography>
            <Button
              variant="contained"
              className={classes.logoutBtn}
              onClick={() => this.logout(this)}
            >
              Logout
            </Button>
          </div>

          {/* TEACHER SECTION */}
          <Paper className={classes.section}>
            <div className={classes.sectionHeader}>
              <img src={TeacherImg} alt="Teacher" className={classes.sectionImage} />
              <div>
                <Typography variant="h6" style={{ fontWeight: 600 }}>
                  Manage Teachers
                </Typography>
                <Typography color="textSecondary">
                  Active: {this.props.dashboardDetails.teacherActive} / Total:{" "}
                  {this.props.dashboardDetails.teacherActive +
                    this.props.dashboardDetails.teacherBlocked}
                </Typography>
              </div>
            </div>
            <div className={classes.sectionActions}>
              <Button variant="outlined" color="primary">
                <Link to="/addTeacher" className={classes.linkBtn}>
                  Add Teacher
                </Link>
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={() => this.handleTableExpand("Teacher")}
              >
                Show
              </Button>
            </div>
          </Paper>

          {/* STUDENT SECTION */}
          <Paper className={classes.section}>
            <div className={classes.sectionHeader}>
              <img src={StudentImg} alt="Student" className={classes.sectionImage} />
              <div>
                <Typography variant="h6" style={{ fontWeight: 600 }}>
                  Manage Students
                </Typography>
                <Typography color="textSecondary">
                  Active: {this.props.dashboardDetails.studentActive} / Total:{" "}
                  {this.props.dashboardDetails.studentActive +
                    this.props.dashboardDetails.studentBlocked}
                </Typography>
              </div>
            </div>
            <div className={classes.sectionActions}>
              <Button
                variant="contained"
                color="primary"
                onClick={() => this.handleTableExpand("Student")}
              >
                Show
              </Button>
            </div>
          </Paper>

          {/* SUBJECT SECTION */}
          <Paper className={classes.section}>
            <div className={classes.sectionHeader}>
              <img src={SubjectImg} alt="Subject" className={classes.sectionImage} />
              <div>
                <Typography variant="h6" style={{ fontWeight: 600 }}>
                  Manage Subjects
                </Typography>
                <Typography color="textSecondary">
                  Active: {this.props.dashboardDetails.subjectActive} / Total:{" "}
                  {this.props.dashboardDetails.subjectActive +
                    this.props.dashboardDetails.subjectBlocked}
                </Typography>
              </div>
            </div>
            <div className={classes.sectionActions}>
              <Button variant="outlined" color="primary">
                <Link to="/addSubject" className={classes.linkBtn}>
                  Add Subject
                </Link>
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={() => this.handleTableExpand("Subject")}
              >
                Show
              </Button>
            </div>
          </Paper>

          {/* TABLE VIEW */}
          <div className={classes.tableContainer}>{tableView}</div>
        </Box>
      );
    }
  }
}

const mapStateToProps = (state) => ({
  user: state.user,
  dashboardDetails: state.dashboardDetails,
});

export default withStyles(useStyles)(
  connect(mapStateToProps, {
    logoutUser,
    getAdminDetails,
    getDashboardCount,
  })(DashboardMain)
);