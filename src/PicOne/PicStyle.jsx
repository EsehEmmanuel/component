import styled from "styled-components";

export const Pic_holder = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  section {
    width: 80%;
    height: 90%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  article {
    padding: 1rem;
    width: 90%;
    height: 90%;

    button {
      padding: 0.4rem;
      width: 8%;

      background-color: white;
      border-radius: 3rem;
    }
    .cont_hold {
      display: flex;
      width: 100%;
      height: 20%;
      align-items: center;
      justify-content: space-between;
      h1 {
        color: #03006f;
        font-size: 3rem;
      }
      p {
        color: #a1a1a1;
      }
    }
    .input_container {
      width: 100%;
      height: 80%;
      display: flex;
      gap: 1rem;
      align-items: center;
      justify-content: center;

      .column {
        width: 100%;
        display: flex;
        justify-content: flex-start;
        align-items: flex-start;
        flex-direction: column;

        ul {
          display: flex;
          flex-direction: column;
          padding-left: 0;
          margin: 0;
          width: 100%;
        }

        li {
          list-style: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #adabab;
          font-size: 1.3rem;
          font-weight: 400;
        }
      }
    }

    .cont1 {
      width: 24%;
      height: 69%;
      display: flex;
      border-radius: 1.3rem;
      padding: 1rem;
      justify-content: center;
      align-items: center;
      background: #ede1ff;
      box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;
    }

    .cont-hold {
      width: 100%;
      height: 100%;
      display: flex;
      gap: 0.5rem;
      flex-direction: column;
      align-items: start;
      justify-content: center;
      p {
        font-size: 1.2rem;
        margin: 0;
      }
    }

    .cont-hold h2 {
      font-weight: 200;
      margin: 0;
    }

    .cont-hold button {
      width: 90%;
      height: 19%;
      border-radius: 33px;
      border: none;
      font-weight: 200;
      font-size: 1rem;
      color: white;
      cursor: pointer;
    }

    .dollar {
      display: flex;
      gap: 0.5rem;
      p {
        font-size: 1rem;

        margin-top: 1rem;
      }
    }

    .dollar span {
      font-weight: 600;
      font-size: 2.5rem;
    }
  }
`;
