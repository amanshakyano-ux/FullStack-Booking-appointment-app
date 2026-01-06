 
 const form = document.getElementById('userForm')

 const API_URL = "http://localhost:3000/users"
let editingId  = null;
 form.addEventListener("submit",async(e)=>{
    e.preventDefault()
     const userData ={
        name:document.getElementById('username').value,
        email:document.getElementById('email').value,
        phone:document.getElementById('phone').value
     }
    try{

      if(editingId){
          await axios.put(`${API_URL}/${editingId}`,userData)
          editingId = null,
          form.querySelector('button').innerText = "Submit";
      }else{

         await axios.post(API_URL,userData);
      }

      const res = await axios.get(API_URL);
      
      displayUsers(res.data);

      form.reset();

    } catch(error){
      console.log(error.message)
    }
     
     
 })
 const userList = document.getElementById('userList')

 function displayUsers(users){
   
   userList.innerHTML= "";
   users.forEach(user => {
      const div = document.createElement('div');
     
      div.textContent = `${user.name}  ,${user.phone}, ${user.email}`;

      const editBtn = document.createElement("button")
      editBtn.style.margin ="10px"
      editBtn.styl
      editBtn.textContent = "EDIT"
      editBtn.onclick = ()=>editUser(user.id,user.name,user.email,user.phone);

      const delButton = document.createElement("button")
      delButton.textContent = "DELETE",
     
      delButton.onclick = ()=>deleteUser(user.id);

      div.appendChild(editBtn)
      div.appendChild(delButton);

      userList.appendChild(div);

       
      
   });
             
 }


 async function editUser(id,name,email,phone) {

      document.getElementById('username').value = name;
      document.getElementById('email').value = email;
      document.getElementById('phone').value = phone;

      editingId=id;

      form.querySelector('button').innerText = "Update";



 }
 async function deleteUser(id){
   try{
       
      await axios.delete(`${API_URL}/${id}`);

      const res = await axios.get(API_URL);
        displayUsers(res.data);
   }catch(error){
      console.log("Delete Error",error.message)
   }

 }
   window.addEventListener("DOMContentLoaded", async () => {
      const res = await axios.get(API_URL);
      displayUsers(res.data);
   });