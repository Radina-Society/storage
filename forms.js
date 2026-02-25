const SHEET_URL = "PASTE_YOUR_SCRIPT_URL_HERE";

document.getElementById("participateForm")
.addEventListener("submit", function(e){
  e.preventDefault();

  const data = {
    name: this.name.value,
    email: this.email.value,
    message: this.message.value
  };

  fetch(SHEET_URL,{
    method:"POST",
    body:JSON.stringify(data)
  })
  .then(res=>alert("Submitted successfully"))
  .catch(err=>alert("Error"));
});