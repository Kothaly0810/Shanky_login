function validate()
{
    var username=document.getElementById("username").value;
    var password=document.getElementsById("password").value;
    if(username=="Shanky"&& password=="@student")
    {
        alert("login succesfully");
        return false;
        
        }
 else 
        {
       alert("login failed");
    }

}
