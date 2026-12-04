function showFact() {
	document.getElementById("fact").textContent ="Planting trees helps absorb carbon dioxide.";
}
function validateForm(){
	 const name = document.getElementById("name").value;
	 const nameErr = document.getElementById("name-error");
	 const email = document.getElementById("email").value;
	 const emailErr = document.getElementById("email-error");
	 
	 let isValid = true; 

	 nameErr.textContent = "";
	 emailErr.textContent = "";

	 if(name === "" || name.length < 2){
	 	//check here
	 	nameErr.textContent="please enter your name";
	 	isValid = false;

	 }

	 if(email === "" || !email.includes("@") || ! email.includes(".") ){
	 	emailErr.textContent = "invalid email";
	 	isValid = false;
	 }
	 if(isValid){
	 	alert("Thank you for supporting Climate Action!");
	 	return true;
	 }else{
        return false;
	 }
}