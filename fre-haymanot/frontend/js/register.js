/* ==========================================================
   Member registration form.
   - validates on the device (the server validates again later)
   - blocks double submission
   - sends to  API_BASE_URL + /api/register  (Phase 9)
   ========================================================== */
(function () {
  const form = document.getElementById('reg-form');
  if (!form) return;
  const FH = window.FH, i18n = FH.i18n, t = i18n.t, L = i18n.L;
  const cfg = window.FH_CONFIG || {};
  const $ = function (id) { return document.getElementById(id); };
  const statusBox = $('form-status'), statusText = $('form-status-text'), statusIcon = $('form-status-icon');
  const btn = $('submit-btn'), btnLabel = $('submit-label');
  const SS_KEY = 'fh_last_registration';
  let submitting = false;
  let lastStatus = null;

  /* ----- department dropdown (from js/content.js) ----- */
  function fillDepartments() {
    const sel = $('department');
    const current = sel.value;
    const depts = (FH.content && FH.content.departments) || [];
    sel.innerHTML = '<option value="">' + FH.esc(t('reg.select')) + '</option>' +
      depts.map(function (d) { return '<option value="' + FH.esc(d.id) + '">' + FH.esc(L(d.name)) + '</option>'; }).join('') +
      '<option value="undecided">' + FH.esc(t('reg.dept.undecided')) + '</option>';
    sel.value = current;
  }
  fillDepartments();

  /* ----- validation helpers ----- */
  const ethRe = /^(?:\+?251|0)?[79]\d{8}$/;      // Ethiopian mobile (09…, 07…, +2519…)
  const intlRe = /^\+[1-9]\d{7,14}$/;            // any international number
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function cleanPhone(raw) { return String(raw || '').replace(/[\s\-().]/g, ''); }
  function normalisePhone(raw) {
    const s = cleanPhone(raw);
    if (ethRe.test(s)) return '+251' + s.slice(-9);
    return s;
  }
  function phoneOk(raw) { const s = cleanPhone(raw); return ethRe.test(s) || intlRe.test(s); }

  function setError(id, key) {
    const input = $(id), box = $('err-' + id);
    if (!input || !box) return;
    if (key) {
      box.textContent = t(key); box.dataset.key = key; box.classList.add('show');
      input.setAttribute('aria-invalid', 'true');
    } else {
      box.textContent = ''; delete box.dataset.key; box.classList.remove('show');
      input.removeAttribute('aria-invalid');
    }
  }

  function validate() {
    const bad = [];
    const name = $('fullName').value.trim();
    const phone = $('phone').value;
    const email = $('email').value.trim();
    const reason = $('reason').value.trim();

    function check(id, key) { setError(id, key); if (key) bad.push(id); }
    check('fullName', !name ? 'err.required' : (name.length < 2 || !/\p{L}/u.test(name) ? 'err.name' : null));
    check('phone', !phone.trim() ? 'err.required' : (!phoneOk(phone) ? 'err.phone' : null));
    check('email', email && !emailRe.test(email) ? 'err.email' : null);
    check('ageGroup', !$('ageGroup').value ? 'err.required' : null);
    check('church', !$('church').value.trim() ? 'err.required' : null);
    check('department', !$('department').value ? 'err.required' : null);
    check('reason', !reason ? 'err.required' : (reason.length < 10 ? 'err.reason' : null));
    check('consent', !$('consent').checked ? 'err.consent' : null);
    return bad;
  }

  /* ----- status banner ----- */
  function showStatus(type, key) {
    lastStatus = { type: type, key: key };
    statusBox.className = 'status show ' + type;
    statusText.textContent = t(key);
    statusIcon.innerHTML = FH.icon(type === 'success' ? 'check' : type === 'info' ? 'info' : 'alert');
    statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function hideStatus() { lastStatus = null; statusBox.className = 'status'; }

  function setLoading(on) {
    submitting = on;
    btn.disabled = on;
    btn.classList.toggle('loading', on);
    btn.setAttribute('aria-busy', String(on));
    btnLabel.textContent = t(on ? 'reg.sending' : 'reg.submit');
  }

  /* clear a field's error as soon as the person edits it */
  form.addEventListener('input', function (e) { if (e.target.id && $('err-' + e.target.id)) setError(e.target.id, null); });
  form.addEventListener('change', function (e) { if (e.target.id && $('err-' + e.target.id)) setError(e.target.id, null); });

  /* ----- submit ----- */
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (submitting) return;                     // blocks double clicks / double Enter
    hideStatus();

    const bad = validate();
    if (bad.length) {
      showStatus('error', 'msg.invalid');
      $(bad[0]).focus();
      return;
    }

    // Spam trap: real people never see or fill this field.
    if ($('website').value) { showStatus('success', 'msg.success'); form.reset(); return; }

    const phone = normalisePhone($('phone').value);
    try {
      if (sessionStorage.getItem(SS_KEY) === phone) { showStatus('info', 'msg.already'); return; }
    } catch (err) { /* storage blocked */ }

    const payload = {
      full_name: $('fullName').value.trim(),
      phone: phone,
      email: $('email').value.trim() || null,
      gender: $('gender').value || null,
      age_group: $('ageGroup').value,
      church: $('church').value.trim(),
      department: $('department').value,
      address: $('address').value.trim() || null,
      reason: $('reason').value.trim(),
      consent: true,
      language: i18n.lang
    };

    const base = String(cfg.API_BASE_URL || '').replace(/\/+$/, '');
    if (!base) { showStatus('info', 'msg.notConnected'); return; }   // honest: nothing is sent

    setLoading(true);
    const ctrl = new AbortController();
    const timer = setTimeout(function () { ctrl.abort(); }, 20000);
    try {
      const res = await fetch(base + '/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
        signal: ctrl.signal
      });
      if (res.status === 200 || res.status === 201) {
        try { sessionStorage.setItem(SS_KEY, phone); } catch (err) { /* ignore */ }
        form.reset(); fillDepartments();
        showStatus('success', 'msg.success');
      } else if (res.status === 409) { showStatus('error', 'msg.duplicate'); }
      else if (res.status === 429) { showStatus('error', 'msg.rate'); }
      else if (res.status === 400 || res.status === 422) { showStatus('error', 'msg.invalid'); }
      else { showStatus('error', 'msg.server'); }
    } catch (err) {
      showStatus('error', 'msg.network');
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  });

  /* ----- keep text correct when the language is switched ----- */
  document.addEventListener('fh:langchange', function () {
    fillDepartments();
    btnLabel.textContent = t(submitting ? 'reg.sending' : 'reg.submit');
    form.querySelectorAll('.error[data-key]').forEach(function (b) { b.textContent = t(b.dataset.key); });
    if (lastStatus) statusText.textContent = t(lastStatus.key);
  });
})();
