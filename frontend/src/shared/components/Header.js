import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { logout } from "../../features/auth/authActions";
import { setGroup } from "../../store/actions/friendsActions";
import styles from "../../styles/Header.module.css";
import Avatar from "./Avatar";
import UserPopover from "./UserPopover";

const Header = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState(null);

  useEffect(() => {
    dispatch(setGroup());
  }, [dispatch]);

  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    handleClose();
  };

  const open = Boolean(anchorEl);

  return (
    <header className={styles.siteHeader}>
      <div className={styles.headerInner}>
        <NavLink to="/" className={styles.logoLink}>
          <img
            src="/small-logo-no-background.png"
            alt="Recruitify"
            className={styles.logoImage}
          />
          <span className={styles.logoText}>Recruitify</span>
        </NavLink>

        <nav className={styles.navGroup} aria-label="Primary navigation">
          <div className={styles.navLinks}>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
              }
            >
              Home
            </NavLink>

            {userInfo && (
              <>
                <NavLink
                  to="/chat"
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
                  }
                >
                  Messages
                </NavLink>
                <NavLink
                  to="/jobs"
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
                  }
                >
                  Jobs
                </NavLink>
              </>
            )}
          </div>

          {!userInfo ? (
            <div className={styles.authActions}>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `${styles.loginBtn} ${isActive ? styles.loginBtnActive : ""}`
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  `${styles.registerBtn} ${
                    isActive ? styles.registerBtnActive : ""
                  }`
                }
              >
                Register
              </NavLink>
            </div>
          ) : (
            <div className={styles.avatarWrap}>
              <Avatar onClick={handleAvatarClick} />
              <UserPopover
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                user={userInfo.user}
                onLogout={handleLogout}
              />
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
