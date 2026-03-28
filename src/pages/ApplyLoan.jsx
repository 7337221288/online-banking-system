import React from "react";
import "./ApplyLoan.css";
import { useNavigate } from "react-router-dom";

function ApplyLoan() {

const navigate = useNavigate();

return (

<div className="loan-page">

<h2 className="page-title">Apply For Loan</h2>

{/* Loan Cards */}

<div className="loan-cards">

<div className="loan-card" onClick={()=>navigate("/dashboard/home-loan")}>
🏠
<h4>Home Loan</h4>
</div>

<div className="loan-card" onClick={()=>navigate("/dashboard/vehicle-loan")}>
🚗
<h4>Vehicle Loan</h4>
</div>

<div className="loan-card" onClick={()=>navigate("/dashboard/personal-loan")}>
💳
<h4>Personal Loan</h4>
</div>

<div className="loan-card" onClick={()=>navigate("/dashboard/education-loan")}>
🎓
<h4>Education Loan</h4>
</div>

<div className="loan-card" onClick={()=>navigate("/dashboard/business-loan")}>
🏢
<h4>Business Loan</h4>
</div>

<div className="loan-card" onClick={()=>navigate("/dashboard/lap-loan")}>
🏡
<h4>Loan Against Property</h4>
</div>

<div className="loan-card" onClick={()=>navigate("/dashboard/creditcard-loan")}>
💳
<h4>Credit Card Loan</h4>
</div>

<div className="loan-card" onClick={()=>navigate("/dashboard/gold-loan")}>
🥇
<h4>Gold Loan</h4>
</div>

<div className="loan-card" onClick={()=>navigate("/dashboard/agriculture-loan")}>
🌾
<h4>Agriculture Loan</h4>
</div>

<div className="loan-card" onClick={()=>navigate("/dashboard/construction-loan")}>
🏗
<h4>Construction Loan</h4>
</div>

<div className="loan-card" onClick={()=>navigate("/dashboard/consumer-loan")}>
📺
<h4>Consumer Durable Loan</h4>
</div>

<div className="loan-card" onClick={()=>navigate("/dashboard/overdraft-loan")}>
🏦
<h4>Overdraft / Cash Credit</h4>
</div>

</div>

</div>

);

}

export default ApplyLoan;