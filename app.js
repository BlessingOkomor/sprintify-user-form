const supabaseUrl = "https://ozjoqkwfvpuebghcitlz.supabase.co";
const supabaseKey = "sb_publishable_nzw11kCeGFd44vVXprSenw_Uo7n97Eu";

const client = supabase.createClient(supabaseUrl, supabaseKey);

const form = document.getElementById("userForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const password = document.getElementById("password").value;

  const { data, error } = await client.from("users").insert([
    {
      email: email,
      phone: phone,
      password: password,
    },
  ]);

  if (error) {
    message.style.color = "red";
    message.textContent = error.message;
    console.log(error);
  } else {
    message.style.color = "green";
    message.textContent = "User added successfully";

    form.reset();

    console.log(data);
  }
});


