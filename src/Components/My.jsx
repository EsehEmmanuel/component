import React from "react";
import { Hompage } from "./MyStyle";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const My = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
  });
  // console.log(input.email, input.password);
  const [error, setError] = useState({
    email: false,
    password: false,
  });

  const handle = (e) => {
    e.preventDefault();
    if (input.email === "") {
      toast.error("please enter your email");
      setError((prev) => ({ ...prev, email: true }));
    } else {
      setError((prev) => ({ ...prev, email: false }));
    }
    if (input.password === "") {
      toast.error("please enter your password");
      setError((prev) => ({ ...prev, password: true }));
    } else {
      setError((prev) => ({ ...prev, email: false }));
    }
  };
  return (
    <>
      <Hompage>
        <article>
          <div className="left_wrapper">
            <form className="left" onSubmit={handle}>
              <h2>Skyline</h2>
              <h3>Welcome to Skyline</h3>
              <p>Glad to see you Let's make something amazing happen</p>
              <div className="info">
                <input
                  type="text"
                  placeholder="Email"
                  style={{ borderColor: error.email ? "red" : "black" }}
                  value={input.email}
                  onChange={(e) =>
                    setInput((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
                {error.email && (
                  <small style={{ color: "red" }}>
                    Please enter a valid email address
                  </small>
                )}
                <input
                  type="text"
                  placeholder="Password"
                  style={{ borderColor: error.email ? "red" : "black" }}
                  value={input.password}
                  onChange={(e) =>
                    setInput((prev) => ({ ...prev, password: e.target.value }))
                  }
                />
                {error.email && (
                  <small style={{ color: "red" }}>
                    Please enter a valid email address
                  </small>
                )}
                <button type="submit">Sign in</button>
              </div>

              <p>or continue with</p>
              <div className="btn">
                <button>Signup with Google</button>
              </div>
            </form>
            <div className="left_under">
              <div className="one">
                <h4>Login now</h4>
                <p>15k + members</p>
              </div>
              <div className="two"></div>
              <div className="three"></div>
            </div>
          </div>
          <div className="right"></div>
        </article>
      </Hompage>
      <ToastContainer autoClose={2000} position="top-center" />
    </>
  );
};

export default My;
