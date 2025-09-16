import styled from "styled-components";
import picture from "./../assets/easy.jpg";

export const Hompage = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: yellow;

  article {
    width: 80%;
    height: 80%;
    background-color: blue;
    display: flex;
    /* gap: 1rem; */
    justify-content: center;
    align-items: center;

    .left_wrapper {
      width: 30%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      background: aqua;
      gap: 1rem;
      .left_under {
        width: 76%;
        display: flex;
        height: 15%;
        background: tomato;

        .one {
          width: 42%;
          height: 100%;
          background: pink;
          text-align: center;
        }
        .two {
          width: 38%;
          height: 100%;
          background: #2f57a3;
        }
        .three {
          width: 20%;
          height: 100%;
          background: #1db443;
        }
      }
    }
    .left {
      width: 75%;
      display: flex;
      flex-direction: column;
      height: 80%;
      border-radius: 1rem;
      padding-left: 1rem;
      background: #f1f1f1;

      h2 {
        font-style: italic;
      }
      h3 {
        font-size: 1.3rem;
      }
      button {
        height: 26%;
        border-radius: 0.5rem;
        width: 86%;
        background-color: #e4572a;
      }
      .info {
        display: flex;
        height: 35%;
        gap: 0.5rem;
        flex-direction: column;
        input {
          border-radius: 0.5rem;
          width: 85%;
          height: 40%;
          gap: 1rem;
        }
      }
    }
    .right {
      width: 25%;
      height: 100%;
      background: url(${picture});
    }
    .btn {
      width: 100%;
      height: 20%;

      button {
        height: 40%;
        background-color: #f1f1f1;
      }
    }
  }
`;
