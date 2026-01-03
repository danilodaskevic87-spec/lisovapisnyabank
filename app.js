const sb = supabase.createClient(
  "https://mefzopeenhfdqfatbjaq.supabase.co",
  "sb_publishable_LU94dUJoW2jwZJ9WIdfsMw_lEnMQobx"
);

async function register(){
  const { error } = await sb.auth.signUp({
    email: email.value,
    password: password.value
  });
  if(error) alert(error.message);
  else alert("✅ Зареєстровано");
}

async function login(){
  const { error } = await sb.auth.signInWithPassword({
    email: email.value,
    password: password.value
  });
  if(error) alert("❌ Невірні дані");
  else location.href = "services.html";
}

async function loadBank(){
  const { data:{user} } = await sb.auth.getUser();
  if(!user) return;

  const { data:bank } = await sb
    .from("bank")
    .select("balance,is_admin,is_vip_user")
    .eq("user_id", user.id)
    .single();

  balance.innerText = bank.balance;

  if(bank.is_admin) role.innerHTML = '<span class="badge admin">ADMIN</span>';
  else if(bank.is_vip_user) role.innerHTML = '<span class="badge vip">VIP</span>';
}

async function buy(price){
  const { data:{user} } = await sb.auth.getUser();
  const { data:bank } = await sb.from("bank").select("balance").eq("user_id",user.id).single();
  if(bank.balance < price){ alert("❌ Недостатньо коштів"); return; }
  await sb.from("bank").update({balance: bank.balance-price}).eq("user_id",user.id);
  loadBank();
}

function buyLis(){
  const q = Number(qty.value||1);
  buy(q*0.3);
}

async function logout(){
  await sb.auth.signOut();
  location.href = "index.html";
}

if(typeof balance!=='undefined') loadBank();
