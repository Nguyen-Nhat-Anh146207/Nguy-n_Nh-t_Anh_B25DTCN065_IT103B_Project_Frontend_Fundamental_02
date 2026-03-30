function register() {
    let users = JSON.parse(localStorage.getItem("users")) || [];

document.getElementById("registerForm").addEventListener("submit", function(e){ // nút sự kiện

    e.preventDefault(); // chặn mặc định trình duyệt

    let fullName = document.getElementById("fullName").value.trim();

    let email = document.getElementById("email").value.trim();

    let password = document.getElementById("password").value;

    let confirmPassword = document.getElementById("confirmPassword").value;

    if(fullName === "" || email === "" || password === "" || confirmPassword === "" ){
        alert("Không được để trống!");
        return;
    }

    if(password !== confirmPassword){
        alert("Mật khẩu không khớp!");
        return;
    }

    let checkEmail = users.find(user => user.email === email );
    if(checkEmail){
        alert("Email đã tồn tại!");
        return;
    }

    let newUser = {
        id: Date.now(),
        fullName,
        email,
        password,
        role: "user"
    };

    users.push(newUser);

    localStorage.setItem( "users", JSON.stringify(users) );

    alert("Đăng ký thành công!");
});
}
register();