function sayYes() {
document.body.innerHTML = `
<div style="
height:100vh;
display:flex;
justify-content:center;
align-items:center;
flex-direction:column;
background:linear-gradient(135deg,#ff4d6d,#ff758f);
color:white;
font-family:Arial;
text-align:center;">
<h1>YAYYYY 💘🎉</h1>
<p>You just made me the happiest person alive 🥹❤️</p>
</div>
`;
}
function moveNo() {
const button = document.getElementById("no");
const x = Math.random() * (window.innerWidth - 100);
const y = Math.random() * (window.innerHeight - 50);
button.style.left = x + "px";
button.style.top = y + "px";
}