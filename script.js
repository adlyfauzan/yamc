function showTab(id){

document.querySelectorAll(".tab").forEach(tab=>{
tab.classList.remove("active");
});

document.getElementById(id).classList.add("active");
}

let applications =
JSON.parse(localStorage.getItem("applications")) || [];

document.getElementById("joinForm").addEventListener("submit",function(e){

e.preventDefault();

const data = {
ucp: document.getElementById("ucp").value,
charname: document.getElementById("charname").value
};

applications.push(data);

localStorage.setItem(
"applications",
JSON.stringify(applications)
);

alert("Formulir berhasil dikirim!");

this.reset();
});

function adminLogin(){

let pass = prompt("Masukkan Password Admin");

if(pass === "admin123"){

showTab("admin");
loadApplications();

}else{

alert("Password Salah!");
}
}

function loadApplications(){

let box = document.getElementById("applications");

box.innerHTML = "";

let data =
JSON.parse(localStorage.getItem("applications")) || [];

data.forEach((item,index)=>{

box.innerHTML += `
<div class="application">

<p><b>UCP:</b> ${item.ucp}</p>
<p><b>Karakter:</b> ${item.charname}</p>

<input
type="text"
id="reason${index}"
placeholder="Alasan Penolakan">

<br><br>

<button onclick="acceptApplication(${index})">
TERIMA
</button>

<button onclick="denyApplication(${index})">
TOLAK
</button>

</div>
`;
});
}

function acceptApplication(index){

let data =
JSON.parse(localStorage.getItem("applications")) || [];

data[index].status = "DITERIMA";

localStorage.setItem(
"applications",
JSON.stringify(data)
);

alert("Pendaftaran diterima.");

loadApplications();
loadStatus();
}

function denyApplication(index){

let data =
JSON.parse(localStorage.getItem("applications")) || [];

let reason =
document.getElementById(
"reason"+index
).value;

if(reason === ""){

alert("Masukkan alasan penolakan.");

return;
}

data[index].status = "DITOLAK";
data[index].reason = reason;

localStorage.setItem(
"applications",
JSON.stringify(data)
);

alert("Pendaftaran ditolak.");

loadApplications();
loadStatus();
}

function loadStatus(){

let box =
document.getElementById("statusList");

let data =
JSON.parse(localStorage.getItem("applications")) || [];

box.innerHTML = "";

data.forEach(item=>{

if(item.status){

box.innerHTML += `

<div class="application">

<h3>${item.charname}</h3>

<p>Status :
<b>${item.status}</b></p>

${
item.status === "DITOLAK"
?
`<p>Alasan :
${item.reason}</p>`
:
""
}

</div>

`;

}

});

}

loadStatus();