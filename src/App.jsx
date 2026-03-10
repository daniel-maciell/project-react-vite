import React from "react";
import BoasVindas from "./components/BoasVindas"
import ButtonCss from "./components/ButtonCss";
import ButtonModule from "./components/ButtonModule"
import ButtonStyled from "./components/ButtonStyled";
export default function App() {
  return(
    <React.Fragment>
      <BoasVindas name ="Kurapika"/>
      <BoasVindas name = "Jairo"/>
      <BoasVindas name = "Killua"/>
      <ButtonCss bgColor="#00FF00" label="xablau" color="#000"/>
      <ButtonModule text="button module"/>
      <ButtonStyled text="button styled" secondary={true}/>
    </React.Fragment>
  )
}
