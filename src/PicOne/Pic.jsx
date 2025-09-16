import React from "react";
import { Pic_holder } from "./PicStyle";
import { GiConfirmed } from "react-icons/gi";

const Pic = () => {
  return (
    <Pic_holder>
      <section>
        <article>
          <button>Pricing</button>
          <div className="cont_hold">
            <h1>
              Our pricing is clear
              <br /> and transperant
            </h1>
            <p>
              No hidden fees, No surprise-just be honest
              <br /> pricing built to scale with your business{" "}
            </p>
          </div>
          <div className="input_container">
            <div className="cont1" style={{ background: "#FAF9F6" }}>
              <div className="cont-hold">
                <h2>Starter</h2>
                <div className="dollar">
                  <span>$32</span>
                  <div className="part">
                    <p>/ Month</p>
                  </div>
                </div>
                <p>
                  for most business that want to
                  <br /> optimize web queries
                </p>
                <div class="column">
                  <ul>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                  </ul>
                </div>
                <button style={{ background: "black" }}>TRY FOR FREE</button>
              </div>
            </div>
            <div className="cont1" style={{ background: "#3452FF" }}>
              <div className="cont-hold">
                <h2>Pro</h2>
                <div className="dollar">
                  <span>$32</span>
                  <div className="part">
                    <p>/ Month</p>
                  </div>
                </div>
                <p>
                  for most business that want to
                  <br /> optimize web queries
                </p>
                <div class="column">
                  <ul>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                  </ul>
                </div>
                <button style={{ background: "white", color: "black" }}>
                  TRY FOR FREE
                </button>
              </div>
            </div>
            <div className="cont1" style={{ background: "#FAF9F6" }}>
              <div className="cont-hold">
                <h2>Advanced</h2>
                <div className="dollar">
                  <span>$32</span>
                  <div className="part">
                    <p>/ Month</p>
                  </div>
                </div>
                <p>
                  for most business that want to
                  <br /> optimize web queries
                </p>
                <div class="column">
                  <ul>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                    <li>
                      <GiConfirmed />
                      Dynamic Videos
                    </li>
                  </ul>
                </div>
                <button style={{ background: "black" }}>TRY FOR FREE</button>
              </div>
            </div>
          </div>
        </article>
      </section>
    </Pic_holder>
  );
};

export default Pic;
