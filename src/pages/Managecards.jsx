import React, { useState, useEffect } from "react";
import "./ManageCards.css";

function ManageCards() {

// 🔐 Mask function
const maskCardNumber = (num) => {
if (!num) return "";
const last4 = num.slice(-4);
return "**** **** **** " + last4;
};

// LocalStorage
const [cards,setCards] = useState(()=>{
const saved = localStorage.getItem("cards");
return saved ? JSON.parse(saved) : [
{
id:1,
label:"Savings Account",
type:"Debit Card",
number:"4587123412344587",
name:"UMA",
expiry:"12/26",
status:"Active",
theme:"debit"
}
];
});

useEffect(()=>{
localStorage.setItem("cards",JSON.stringify(cards));
},[cards]);

const [activeMenu,setActiveMenu] = useState(null);
const [selectedCard,setSelectedCard] = useState(null);
const [editCard,setEditCard] = useState(null);

const [editData,setEditData] = useState({
label:"",
expiry:"",
name:""
});

const [showAdd,setShowAdd] = useState(false);

const [newCard,setNewCard] = useState({
label:"",
type:"",
number:"",
name:"",
expiry:"",
theme:"debit"
});

// Manage
const handleManage = (card)=>setSelectedCard(card);

// Menu
const toggleMenu = (e,id)=>{
e.stopPropagation();
setActiveMenu(activeMenu===id?null:id);
};

const closeMenu = ()=>setActiveMenu(null);

// Block
const toggleBlock=(id)=>{
setCards(cards.map(c=>
c.id===id
?{...c,status:c.status==="Active"?"Blocked":"Active"}
:c
));
};

// Delete
const deleteCard=(id)=>{
setCards(cards.filter(c=>c.id!==id));
setSelectedCard(null);
};

// Edit
const handleEdit=(card)=>{
setEditCard(card);
setEditData({
label:card.label,
expiry:card.expiry,
name:card.name
});
setActiveMenu(null);
};

const saveEdit=()=>{
setCards(cards.map(c=>
c.id===editCard.id ? {...c,...editData} : c
));
setEditCard(null);
};

// Add Card
const handleAddCard=()=>{

if(!newCard.label || !newCard.type || !newCard.number){
alert("Please fill all fields");
return;
}

const card={
...newCard,
id:Date.now(),
status:"Active",
theme:newCard.type==="Credit Card"?"credit":"debit"
};

setCards([...cards,card]);
setShowAdd(false);

setNewCard({
label:"",
type:"",
number:"",
name:"",
expiry:"",
theme:"debit"
});
};

return (

<div className="cards-page" onClick={closeMenu}>

<h1 className="title">Manage <span>Cards</span></h1>

<p className="subtitle">
View, control and manage your debit & credit cards
</p>

<div className="cards-grid">

{cards.map(card=>(
<div className="card-wrapper" key={card.id}>

<div className={`bank-card ${card.theme}`}>
<div className="chip"></div>

<p className="card-type">{card.type}</p>
<p className="card-number">{maskCardNumber(card.number)}</p>

<div className="card-bottom">
<span>{card.name}</span>
<span>{card.expiry}</span>
</div>
</div>

<h3>{card.label}</h3>

<p className={card.status==="Active"?"status active":"status blocked"}>
● {card.status}
</p>

<div className="card-actions">

<button className="manage-btn" onClick={()=>handleManage(card)}>
Manage
</button>

<div className="menu-container">

<button className="menu-btn" onClick={(e)=>toggleMenu(e,card.id)}>
⋮
</button>

{activeMenu===card.id && (
<div className="dropdown">

<p onClick={()=>toggleBlock(card.id)}>
{card.status==="Active"?"Block Card":"Unblock Card"}
</p>

<p onClick={()=>handleEdit(card)}>
Edit Card
</p>

<p className="delete" onClick={()=>deleteCard(card.id)}>
Delete Card
</p>

</div>
)}

</div>

</div>

</div>
))}

</div>

<div className="add-card">
<button onClick={()=>setShowAdd(true)}>+ Add New Card</button>
</div>

{/* MANAGE MODAL */}
{selectedCard && (
<div className="modal">
<div className="modal-content">

<h2>Manage Card</h2>

<p><b>Type:</b> {selectedCard.type}</p>
<p><b>Number:</b> {maskCardNumber(selectedCard.number)}</p>
<p><b>Name:</b> {selectedCard.name}</p>
<p><b>Expiry:</b> {selectedCard.expiry}</p>
<p><b>Status:</b> {selectedCard.status}</p>

<div className="manage-actions">

<button onClick={()=>toggleBlock(selectedCard.id)}>
{selectedCard.status==="Active"?"Block":"Unblock"}
</button>

<button onClick={()=>alert("Limit Updated")}>
Set Limits
</button>

<button onClick={()=>alert("Online Payment Enabled")}>
Online Payment
</button>

<button className="delete" onClick={()=>deleteCard(selectedCard.id)}>
Delete
</button>

</div>

<button className="close-btn" onClick={()=>setSelectedCard(null)}>
Close
</button>

</div>
</div>
)}

{/* EDIT MODAL */}
{editCard && (
<div className="modal">
<div className="modal-content">

<h2>Edit Card</h2>

<select
value={editData.label}
onChange={(e)=>setEditData({...editData,label:e.target.value})}
>
<option value="Savings Account">Savings Account</option>
<option value="Salary Card">Salary Card</option>
<option value="Personal Card">Personal Card</option>
</select>

<input
placeholder="Card Holder Name"
value={editData.name}
onChange={(e)=>setEditData({...editData,name:e.target.value})}
/>

<input
placeholder="Expiry"
value={editData.expiry}
onChange={(e)=>setEditData({...editData,expiry:e.target.value})}
/>

<div className="manage-actions">
<button onClick={saveEdit}>Save</button>
<button onClick={()=>setEditCard(null)}>Cancel</button>
</div>

</div>
</div>
)}

{/* ADD CARD MODAL */}
{showAdd && (
<div className="modal">
<div className="modal-content">

<h2>Add New Card</h2>

<select
value={newCard.label}
onChange={(e)=>setNewCard({...newCard,label:e.target.value})}
>
<option value="">Select Card Label</option>
<option value="Savings Account">Savings Account</option>
<option value="Salary Card">Salary Card</option>
<option value="Personal Card">Personal Card</option>
</select>

<select
value={newCard.type}
onChange={(e)=>setNewCard({
...newCard,
type:e.target.value,
theme:e.target.value==="Credit Card"?"credit":"debit"
})}
>
<option value="">Select Card Type</option>
<option value="Debit Card">Debit Card</option>
<option value="Credit Card">Credit Card</option>
<option value="Prepaid Card">Prepaid Card</option>
<option value="Virtual Card">Virtual Card</option>
</select>

<input
placeholder="Card Number"
value={newCard.number}
onChange={(e)=>setNewCard({...newCard,number:e.target.value})}
/>

<input
placeholder="Card Holder Name"
value={newCard.name}
onChange={(e)=>setNewCard({...newCard,name:e.target.value})}
/>

<input
placeholder="Expiry (MM/YY)"
value={newCard.expiry}
onChange={(e)=>setNewCard({...newCard,expiry:e.target.value})}
/>

<div className="manage-actions">

<button onClick={handleAddCard}>Add Card</button>
<button onClick={()=>setShowAdd(false)}>Cancel</button>

</div>

</div>
</div>
)}

</div>
);

}

export default ManageCards;