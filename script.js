function registerStudent(){
    let nmae=document.getElementsById("name").value;
    let age=document.getElementById("age").value;
    let email=document.getElementById("email").value;
    let course=document.getElementById("course").value;


   }
      if(name==""||age==""||email==""||course==""
        document.getElementById("message").innerHTML=
        "Plese Fill All Fields";



        document.getElementById("message").style.color="red";
    

    
    else if(age<18){
        document.getElementById("message").style.color="orange";
        "Age Must Be 18 or Above";
        document.getElementById("message").style.color="orange";
    }else{
        document.getElementById("message").innerHTML="registrartion successfull";
        document.getElementById("message").style.color="green";
        console.log("Student Name:",name);
        console.log("Age:",age);
        console.log("Email:",email);
        console.log("Course:",course);
    }

    {

    }








    