renderHeader('plans');
renderFooter();

async function loadPlans(){
  const el = document.getElementById('plansContent');
  el.innerHTML = `<div class="ticket-row" aria-label="Loading plans">${Array.from({length:3}, () => '<div class="skeleton" aria-hidden="true"></div>').join('')}</div>`;
  try{
    const subs = await apiRequest('/subscriptions') || [];
    document.getElementById('planCount').textContent = `${subs.length} plan${subs.length===1?'':'s'}`;
    renderPlans(subs);
  }catch(err){
    showApiError(err);
    el.innerHTML = `<div class="error-banner">Plans could not load. Check the API connection and try again.</div>`;
  }
}

function renderPlans(subs){
  const el = document.getElementById('plansContent');
  const user = getSession();
  if (!subs.length){
    el.innerHTML = `<div class="empty">There are no plans available right now. Please check back later.</div>`;
    return;
  }
  el.innerHTML = `<div class="ticket-row">${subs.map(s => `
    <div class="ticket">
      <div class="ticket-main">
        <div class="ticket-desc">${esc(s.description || '')}</div>
        <button class="btn ${user && user.subscriptionType === s.planType ? 'btn-ghost' : 'btn-gold'} btn-sm" data-plan="${esc(s.planType)}" ${user && user.subscriptionType === s.planType ? 'disabled aria-current="true"' : ''}>
          ${user && user.subscriptionType === s.planType ? 'Current plan' : 'Choose plan'}
        </button>
      </div>
      <div class="ticket-stub">
        <div class="ticket-plan">${esc(s.planType)}</div>
        <div class="ticket-price mono">₹${s.price}</div>
        <div class="ticket-days">${s.durationDays} days</div>
      </div>
  </div>`).join('')}</div>`;
  el.querySelectorAll('[data-plan]').forEach(button => button.addEventListener('click', () => choosePlan(button.dataset.plan)));
}

async function choosePlan(planType){
  const user = getSession();
  if (!user){
    showToast('Log in first to choose a plan.', true);
    setTimeout(() => window.location.href = 'login.html', 700);
    return;
  }
  try{
    const updated = { ...user, subscriptionType: planType, subscriptionActive: true };
    const saved = await apiRequest(`/users/${user.id}`, { method: 'PUT', body: JSON.stringify(updated) });
    setSession(saved);
    showToast(`You're now on the ${planType} plan.`);
    renderHeader('plans');
    loadPlans();
  }catch(err){
    showApiError(err);
  }
}

loadPlans();
