const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#site-nav');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');
  }));
}
const form=document.getElementById('contactForm');
if(form){
  const button=form.querySelector('button[type="submit"]');
  const status=form.querySelector('#formStatus');
  let submitting=false;
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(submitting||!form.reportValidity())return;
    submitting=true;
    button.disabled=true;
    const previous=button.textContent;
    button.textContent='Sending...';
    status.className='form-status';
    status.textContent='Sending your enquiry...';
    try{
      const response=await fetch(form.action,{
        method:'POST',
        body:new FormData(form),
        headers:{'Accept':'application/json'}
      });
      const result=await response.json();
      if(!response.ok||!result.success)throw new Error(result.message||'Submission was not accepted.');
      form.reset();
      status.className='form-status success';
      status.textContent='Thank you. Your enquiry has been sent successfully. We will get back to you.';
    }catch(error){
      status.className='form-status error';
      status.textContent='We could not send your enquiry. Please try again or email info@mhatechsolutions.com.';
    }finally{
      submitting=false;
      button.disabled=false;
      button.textContent=previous;
    }
  });
}
