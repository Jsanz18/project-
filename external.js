Fuction showFact() {
	document.getElementById("fact").textcontent ="Planting trees helps absorb carbon dioxide.";
}
Fuction ValidateForm(){
	 const name = document.getElementById("name").value;
	 const nameErr = document.getElementById("name-error");
	 const email = document.getElementById("email").value;
	 const emailErr = document.getElemenById("email-error");
	 
	 let isValid = true; 

	 nameErr.textcontent = "";
	 emailErr.textcontent = "";

	 if(name === "" || name < 2){
	 	//check here
	 	nameErr.textcontent="please enter your name";
	 	isvalid = false;

	 }

	 if(email === "" || !email.includes("@") || ! email.includes(".") ){
	 	emailErr.textcontent = "invalid email";
	 	isValid = false;
	 }
	 if(isValid){
	 	alert("Thank you for supporting Climate Action!");
	 	return true;
	 }else{
        return false;
	 }
}