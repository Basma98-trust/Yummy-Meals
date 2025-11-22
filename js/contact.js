export class ContactForm {
  constructor(container) {
    this.container = container;
  }

  render() {
    this.container.innerHTML = `
      <form id="contactForm" class="row g-3 text-white">
        <div class="col-md-6">
          <input type="text" id="nameInput" placeholder="Name" class="form-control" />
          <div id="nameAlert" class="text-danger d-none">Name must be at least 3 letters</div>
        </div>
        <div class="col-md-6">
          <input type="email" id="emailInput" placeholder="Email" class="form-control" />
          <div id="emailAlert" class="text-danger d-none">Invalid email, email must contain @ , please enter valid email</div>
        </div>

        <div class="col-md-6">
          <input type="text" id="phoneInput" placeholder="Phone" class="form-control" />
          <div id="phoneAlert" class="text-danger d-none">Invalid phone</div>
        </div>
        <div class="col-md-6">
          <input type="text" id="ageInput" placeholder="Age" class="form-control" />
          <div id="ageAlert" class="text-danger d-none">Invalid age</div>
        </div>

        <div class="col-md-6">
          <input type="password" id="passwordInput" placeholder="Password" class="form-control" />
          <div id="passwordAlert" class="text-danger d-none">Password must be at least 8 chars</div>
        </div>
        <div class="col-md-6">
          <input type="password" id="repasswordInput" placeholder="Re-enter Password" class="form-control" />
          <div id="repasswordAlert" class="text-danger d-none">Passwords do not match</div>
        </div>

        <div class="col-12">
          <button type="submit" id="submitBtn" class="btn btn-outline-danger w-100" disabled>Submit</button>
        </div>
      </form>
    `;

    this.setupValidation();
  }

  setupValidation() {
    const nameInput = document.getElementById("nameInput");
    const emailInput = document.getElementById("emailInput");
    const phoneInput = document.getElementById("phoneInput");
    const ageInput = document.getElementById("ageInput");
    const passwordInput = document.getElementById("passwordInput");
    const repasswordInput = document.getElementById("repasswordInput");
    const submitBtn = document.getElementById("submitBtn");

    const regex = {
      name: /^[A-Za-z ]{3,}$/,
      email: /^[^ ]+@[^ ]+\.[a-z]{2,3}$/,
      phone: /^[0-9]{10,14}$/,
      age: /^[1-9][0-9]?$/,
      password: /^[A-Za-z0-9]{8,}$/,
    };

    function validateInputs() {
      const nameValid = regex.name.test(nameInput.value);
      const emailValid = regex.email.test(emailInput.value);
      const phoneValid = regex.phone.test(phoneInput.value);
      const ageValid = regex.age.test(ageInput.value);
      const passwordValid = regex.password.test(passwordInput.value);
      const repasswordValid = repasswordInput.value === passwordInput.value;

      document
        .getElementById("nameAlert")
        .classList.toggle("d-none", nameValid);
      document
        .getElementById("emailAlert")
        .classList.toggle("d-none", emailValid);
      document
        .getElementById("phoneAlert")
        .classList.toggle("d-none", phoneValid);
      document.getElementById("ageAlert").classList.toggle("d-none", ageValid);
      document
        .getElementById("passwordAlert")
        .classList.toggle("d-none", passwordValid);
      document
        .getElementById("repasswordAlert")
        .classList.toggle("d-none", repasswordValid);

      submitBtn.disabled = !(
        nameValid &&
        emailValid &&
        phoneValid &&
        ageValid &&
        passwordValid &&
        repasswordValid
      );
    }

  
    document.querySelectorAll("#contactForm input").forEach((input) => {
      input.addEventListener("keyup", validateInputs);
    });

    
    document.getElementById("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
    });
  }
}
