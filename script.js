(function(){
  // ---- Mobile nav toggle ----
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', function(){
    var open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // ---- Font size control ----
  var root = document.documentElement;
  var step = 1;
  function applyStep(){ root.style.setProperty('--step', step.toFixed(2)); }
  document.getElementById('btnIncrease').addEventListener('click', function(){
    step = Math.min(1.6, step + 0.1); applyStep();
  });
  document.getElementById('btnDecrease').addEventListener('click', function(){
    step = Math.max(0.85, step - 0.1); applyStep();
  });
  document.getElementById('btnReset').addEventListener('click', function(){
    step = 1; applyStep();
  });

  // ---- High contrast toggle ----
  var contrastBtn = document.getElementById('btnContrast');
  contrastBtn.addEventListener('click', function(){
    var on = document.body.classList.toggle('high-contrast');
    contrastBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  });

  // ---- Accessible form validation ----
  var form = document.getElementById('regForm');
  var errorSummary = document.getElementById('errorSummary');
  var errorList = document.getElementById('errorList');
  var successBox = document.getElementById('successBox');

  var required = [
    {id:'teamName', msg:'Nome da equipe'},
    {id:'captainName', msg:'Nome do(a) capitão(ã)'},
    {id:'email', msg:'E-mail de contato'},
    {id:'city', msg:'Cidade / Estado'}
  ];

  function clearErrors(){
    required.forEach(function(f){
      var field = document.getElementById(f.id).closest('.field');
      field.classList.remove('invalid');
    });
    document.getElementById('agree').closest('.field').classList.remove('invalid');
    errorSummary.classList.remove('show');
    errorList.innerHTML = '';
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    clearErrors();
    successBox.classList.remove('show');
    var errors = [];

    required.forEach(function(f){
      var el = document.getElementById(f.id);
      var value = el.value.trim();
      var invalid = value === '';
      if(f.id === 'email' && value !== ''){
        var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!re.test(value)) invalid = true;
      }
      if(invalid){
        el.closest('.field').classList.add('invalid');
        errors.push({id: f.id, msg: f.msg});
      }
    });

    var agree = document.getElementById('agree');
    if(!agree.checked){
      agree.closest('.field').classList.add('invalid');
      errors.push({id:'agree', msg:'Concordância com o regulamento'});
    }

    if(errors.length > 0){
      errors.forEach(function(err){
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + err.id;
        a.textContent = err.msg;
        a.addEventListener('click', function(ev){
          ev.preventDefault();
          document.getElementById(err.id).focus();
        });
        li.appendChild(a);
        errorList.appendChild(li);
      });
      errorSummary.classList.add('show');
      errorSummary.focus();
    } else {
      successBox.classList.add('show');
      successBox.focus();
      form.reset();
    }
  });
})();
