function login(){

    let users = JSON.parse( localStorage.getItem("users") ) || [];

    let email =  document.getElementById("email").value.trim();

    let password = document.getElementById("password").value;

    if(email === "" || password === ""){
        alert("Không được để trống!");
        return;
    }

    let user = users.find( p => p.email === email && p.password === password);

    if(!user){
        alert("Sai email hoặc mật khẩu!");
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user) );
    alert("Đăng nhập thành công!");
};