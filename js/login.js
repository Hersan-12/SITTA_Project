// Login sederhana
const USER = "Admin";
const PASS = "adminsitta";

function doLogin(){
  const u = document.getElementById('username').value.trim();
  const p = document.getElementById('password').value.trim();
  const err = document.getElementById('loginError');

  if(u === "" || p === ""){
    err.textContent = "Username dan Password tidak boleh kosong !";
    err.style.display = "block";
    return;
  }

  if(u === USER && p === PASS){
    sessionStorage.setItem('logged','1');
    sessionStorage.setItem('role','admin');
    sessionStorage.setItem('user', u);
    window.location = "index.html";
  } else {
    err.textContent = "Username atau Password salah !";
    err.style.display = "block";

    // efek goyang
    const card = document.querySelector(".login-card");
    card.classList.remove("shake");
    void card.offsetWidth; // reset animasi
    card.classList.add("shake");
  }
}

// Tekan ENTER pada username → pindah ke password
document.getElementById("username").addEventListener("keydown", function(e){
  if(e.key === "Enter"){
    document.getElementById("password").focus();
  }
});

// Tekan ENTER pada password → login
document.getElementById("password").addEventListener("keydown", function(e){
  if(e.key === "Enter"){
    doLogin();
  }
});
