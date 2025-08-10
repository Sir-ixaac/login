     
     
      const regSection = document.getElementById("reg");
      const loginSection = document.getElementById("login");

      function showLogin() {
         regSection.style.display = "none";
         loginSection.style.display = "block";
      }

      function showRegistration() {
         loginSection.style.display = "none";
         regSection.style.display = "block";
      }

      // Switch between forms
      document.getElementById("showLoginBtn").addEventListener("click", function (e) {
         e.preventDefault();
         showLogin();
      });

      document.getElementById("showRegBtn").addEventListener("click", function (e) {
         e.preventDefault();
         showRegistration();
      });

      // Registration
      document.getElementById("btnRegister").addEventListener("click", function (e) {
         e.preventDefault();
         const name = document.getElementById('regName').value.trim();
         const email = document.getElementById('regEmail').value.trim();
         const password = document.getElementById('regPassword').value.trim();
         const confirmPassword = document.getElementById('regConfirm').value.trim();

         if (!name || !email || !password || !confirmPassword) {
            alert("Kindly fill in all fields.");
            return;
         }
         if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
         }

         // Save details
         localStorage.setItem("email", email);
         localStorage.setItem("password", password);

         alert("Registration Successful!\nName: " + name);
         showLogin();
      });

      // Login
      document.getElementById("btnLogin").addEventListener("click", function (e) {
         e.preventDefault();
         const email = document.getElementById('loginEmail').value.trim();
         const password = document.getElementById('loginPassword').value.trim();

         const storedEmail = localStorage.getItem("email");
         const storedPass = localStorage.getItem("password");

         if (email === storedEmail && password === storedPass) {
            localStorage.setItem("logged", "true");
            window.location.href = "dashboard.html";
         } else {
            document.getElementById("loginError").innerText = "No account found or incorrect details.";
         }
      });

      // emoji-opacity

             document.querySelectorAll('.input-container').forEach(container => {
             const input = container.querySelector('input');
             const icon = container.querySelector('.icon');

                if (input && icon) {
                input.addEventListener('input', () => {
                  icon.style.opacity = input.value.trim() ? '0' : '1';

            });
          }
     });
