import React from "react";
import { Row, Col } from "antd";
import "antd/dist/reset.css";


const boxStyle = {
background: "#fafafa",
textColor: "#000",
border: "1px solid #d9d9d9",
padding: 16,
textAlign: "center",
borderRadius: 6,
minHeight: 64,
display: "flex",
alignItems: "center",
justifyContent: "center",
fontWeight: 600,
};


export default function GridQuizPage() {
return (
<div style={{ padding: 16 }}>
<Row gutter={16}>
<Col xs={24} md={6}>
<div style={boxStyle}>Column 1</div>
</Col>


<Col xs={24} md={6}>
<div style={boxStyle}>Column 2</div>
</Col>


<Col xs={24} md={6}>
<div style={boxStyle}>Column 3</div>
</Col>


<Col xs={24} md={6}>
<div style={boxStyle}>Column 4</div>
</Col>
</Row>
</div>
);
}