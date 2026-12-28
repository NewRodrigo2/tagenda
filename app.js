(() => {
  'use strict';

  const DB_NAME = 'tagenda-local-v1';
  const DB_VERSION = 1;
  const PBKDF2_ITERATIONS = 800000;
  const IDLE_MS = 5 * 60 * 1000;
  const LOCKOUT_MS = 30 * 1000;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const $ = id => document.getElementById(id);
  const authScreen = $('auth-screen');
  const appShell = $('app-shell');
  const authForm = $('auth-form');
  const pinInput = $('pin');
  const confirmPinWrap = $('confirm-pin-wrap');
  const confirmPinInput = $('pin-confirm');
  const authSubmit = $('auth-submit');
  const forgotPinButton = $('forgot-pin');
  const authTitle = $('auth-title');
  const authHelp = $('auth-help');
  const authSummary = $('auth-summary');
  const readingForm = $('reading-form');
  const readingSummary = $('reading-summary');
  const historyList = $('history-list');
  const historyEmpty = $('history-empty');
  const detailDialog = $('reading-detail-dialog');
  const editDialog = $('edit-dialog');
  const deleteDialog = $('delete-dialog');
  const resetDialog = $('reset-dialog');
  const resetCheck = $('reset-confirm-check');
  const resetConfirmButton = $('confirm-reset');
  const toast = $('toast');
  const installButtons = document.querySelectorAll('.install-app-button');
  let deferredInstallPrompt = null;

  let db;
  let vaultMeta;
  let sessionKey = null;
  let readings = [];
  let createFirstPin = false;
  let blockUntil = 0;
  let lastActivity = Date.now();
  let currentDetailId = null;
  let currentEditId = null;
  let currentDeleteId = null;
  let toastTimer;

  const fieldSpecs = [
    { key: 'systolic', input: $('systolic'), error: $('systolic-error'), min: 50, max: 250, name: 'La presión sistólica' },
    { key: 'diastolic', input: $('diastolic'), error: $('diastolic-error'), min: 40, max: 150, name: 'La presión diastólica' },
    { key: 'pulse', input: $('pulse'), error: $('pulse-error'), min: 40, max: 200, name: 'El pulso' }
  ];
  const editSpecs = [
    { key: 'systolic', input: $('edit-systolic'), error: $('edit-systolic-error'), min: 50, max: 250, name: 'La presión sistólica' },
    { key: 'diastolic', input: $('edit-diastolic'), error: $('edit-diastolic-error'), min: 40, max: 150, name: 'La presión diastólica' },
    { key: 'pulse', input: $('edit-pulse'), error: $('edit-pulse-error'), min: 40, max: 200, name: 'El pulso' }
  ];

  function openDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains('meta')) database.createObjectStore('meta', { keyPath: 'key' });
        if (!database.objectStoreNames.contains('records')) database.createObjectStore('records', { keyPath: 'id' });
        if (!database.objectStoreNames.contains('control')) database.createObjectStore('control', { keyPath: 'key' });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('No se pudo abrir el almacenamiento local.'));
      request.onblocked = () => reject(new Error('Cierra otras pestañas de T/Agenda y vuelve a intentarlo.'));
    });
  }

  function requestFrom(storeName, mode, createRequest) {
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, mode);
      const request = createRequest(transaction.objectStore(storeName));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('No se pudo completar la operación local.'));
      transaction.onabort = () => reject(transaction.error || new Error('La operación local se interrumpió.'));
    });
  }

  const getMeta = key => requestFrom('meta', 'readonly', store => store.get(key));
  const putMeta = value => requestFrom('meta', 'readwrite', store => store.put(value));
  const getControl = () => requestFrom('control', 'readonly', store => store.get('auth'));
  const putControl = value => requestFrom('control', 'readwrite', store => store.put(value));
  const getAllRecords = () => requestFrom('records', 'readonly', store => store.getAll());
  const putRecord = value => requestFrom('records', 'readwrite', store => store.put(value));
  const deleteRecord = id => requestFrom('records', 'readwrite', store => store.delete(id));

  function randomBytes(length) {
    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);
    return bytes;
  }

  async function deriveWrappingKey(pin, salt, iterations) {
    const baseKey = await crypto.subtle.importKey('raw', encoder.encode(pin), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function createVault(pin) {
    const salt = randomBytes(16);
    const wrappingKey = await deriveWrappingKey(pin, salt, PBKDF2_ITERATIONS);
    const dataKey = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
    const rawDataKey = new Uint8Array(await crypto.subtle.exportKey('raw', dataKey));
    const wrapIv = randomBytes(12);
    const wrappedKey = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: wrapIv }, wrappingKey, rawDataKey);
    rawDataKey.fill(0);
    vaultMeta = {
      key: 'vault',
      version: 1,
      kdf: { name: 'PBKDF2', hash: 'SHA-256', iterations: PBKDF2_ITERATIONS },
      cipher: 'AES-GCM',
      salt: salt.buffer,
      wrapIv: wrapIv.buffer,
      wrappedKey
    };
    await putMeta(vaultMeta);
    await putControl({ key: 'auth', failedCount: 0, blockedUntil: 0 });
    sessionKey = await crypto.subtle.importKey('raw', await crypto.subtle.exportKey('raw', dataKey), { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  }

  async function unlockVault(pin) {
    const salt = new Uint8Array(vaultMeta.salt);
    const wrappingKey = await deriveWrappingKey(pin, salt, vaultMeta.kdf.iterations);
    const rawDataKey = new Uint8Array(await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: new Uint8Array(vaultMeta.wrapIv) },
      wrappingKey,
      vaultMeta.wrappedKey
    ));
    sessionKey = await crypto.subtle.importKey('raw', rawDataKey, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
    rawDataKey.fill(0);
  }

  function bytesToBuffer(bytes) {
    return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  }

  async function encryptReading(reading) {
    const id = reading.id || crypto.randomUUID();
    const iv = randomBytes(12);
    const plaintext = encoder.encode(JSON.stringify({
      systolic: reading.systolic,
      diastolic: reading.diastolic,
      pulse: reading.pulse,
      timestampUtc: reading.timestampUtc
    }));
    const ciphertext = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv, additionalData: encoder.encode(id) },
      sessionKey,
      plaintext
    );
    return { id, iv: bytesToBuffer(iv), ciphertext };
  }

  async function decryptReading(record) {
    const plaintext = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: new Uint8Array(record.iv), additionalData: encoder.encode(record.id) },
      sessionKey,
      record.ciphertext
    );
    return { id: record.id, ...JSON.parse(decoder.decode(plaintext)) };
  }

  function clearFieldErrors(specs, summary) {
    for (const spec of specs) {
      spec.error.textContent = '';
      spec.input.removeAttribute('aria-invalid');
    }
    summary.hidden = true;
    summary.textContent = '';
  }

  function validateValue(raw, spec) {
    if (raw === '') return { error: 'Ingresa un valor entero para continuar.' };
    if (!/^\d+$/.test(raw)) return { error: 'Solo se admiten números enteros, sin decimales.' };
    if (raw.length > 3) return { error: 'Escribe hasta tres cifras.' };
    const value = Number.parseInt(raw, 10);
    if (value < spec.min || value > spec.max) {
      if (spec.key === 'systolic') return { error: 'La presión sistólica debe estar entre 50 y 250 mmHg.' };
      if (spec.key === 'diastolic') return { error: 'La presión diastólica debe estar entre 40 y 150 mmHg.' };
      return { error: 'El pulso debe estar entre 40 y 200 latidos por minuto.' };
    }
    return { value };
  }

  function readForm(specs, summary) {
    clearFieldErrors(specs, summary);
    const result = {};
    const errors = [];
    for (const spec of specs) {
      const validated = validateValue(spec.input.value, spec);
      if (validated.error) {
        spec.error.textContent = validated.error;
        spec.input.setAttribute('aria-invalid', 'true');
        errors.push(validated.error);
      } else {
        result[spec.key] = validated.value;
      }
    }
    if (errors.length === 0 && result.diastolic >= result.systolic) {
      const diastolicSpec = specs.find(spec => spec.key === 'diastolic');
      diastolicSpec.error.textContent = 'La presión diastólica debe ser menor que la sistólica.';
      diastolicSpec.input.setAttribute('aria-invalid', 'true');
      errors.push(diastolicSpec.error.textContent);
    }
    if (errors.length > 1) {
      summary.textContent = 'Revisa los campos marcados antes de guardar.';
      summary.hidden = false;
    }
    if (errors.length) {
      specs.find(spec => spec.input.getAttribute('aria-invalid') === 'true')?.input.focus();
      return null;
    }
    return result;
  }

  function classify(systolic, diastolic) {
    if (systolic <= 139 && diastolic >= 90) {
      if (diastolic === 90) return { code: 'green', label: 'Presión dentro de lo normal' };
      if (diastolic <= 95) return { code: 'yellow', label: 'Presión en límites altos' };
      return { code: 'red', label: 'Requiere revisión médica' };
    }
    if (systolic >= 140 && diastolic < 90) {
      return systolic <= 159
        ? { code: 'yellow', label: 'Presión en límites altos' }
        : { code: 'red', label: 'Requiere revisión médica' };
    }
    if (systolic >= 140 && diastolic >= 90) return { code: 'red', label: 'Requiere revisión médica' };
    if (systolic < 120 && diastolic < 80) return { code: 'green', label: 'Presión dentro de lo normal' };
    if (systolic >= 120 && systolic <= 129 && diastolic >= 80 && diastolic <= 84) {
      return { code: 'green', label: 'Presión dentro de lo normal' };
    }
    if (systolic >= 130 && systolic <= 139 && diastolic >= 85 && diastolic <= 89) {
      return { code: 'yellow', label: 'Presión en límites altos' };
    }
    return { code: 'neutral', label: 'Sin clasificación' };
  }

  function formatDate(iso) {
    return new Intl.DateTimeFormat('es', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso));
  }

  function renderHistory() {
    readings.sort((a, b) => b.timestampUtc.localeCompare(a.timestampUtc));
    historyList.replaceChildren();
    historyEmpty.hidden = readings.length > 0;
    for (const reading of readings) {
      const status = reading.diastolic >= reading.systolic
        ? { code: 'neutral', label: 'Lectura no válida' }
        : classify(reading.systolic, reading.diastolic);
      const item = document.createElement('li');
      item.className = 'reading-list-item';
      const row = document.createElement('button');
      row.className = 'reading-row';
      row.type = 'button';
      row.setAttribute('aria-label', `Abrir lectura del ${formatDate(reading.timestampUtc)}: sistólica ${reading.systolic}, diastólica ${reading.diastolic}, pulso ${reading.pulse}. Estado: ${status.label}.`);
      const date = document.createElement('p');
      date.className = 'reading-time';
      date.textContent = formatDate(reading.timestampUtc);
      const badge = document.createElement('span');
      badge.className = `status-pill status-${status.code}`;
      badge.textContent = `Estado → ${status.label}`;
      const summary = document.createElement('span');
      summary.className = 'reading-row-summary';
      summary.textContent = `${reading.systolic}/${reading.diastolic} mmHg · Pulso ${reading.pulse} lpm`;
      const text = document.createElement('span');
      text.className = 'reading-row-text';
      text.append(date, summary);
      const main = document.createElement('span');
      main.className = 'reading-row-main';
      main.append(text, badge);
      const arrow = document.createElement('span');
      arrow.className = 'reading-row-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '›';
      row.append(main, arrow);
      row.addEventListener('click', () => openReadingDetail(reading.id));
      item.append(row);
      historyList.append(item);
    }
  }

  async function loadReadings() {
    const encrypted = await getAllRecords();
    const decrypted = [];
    let failed = 0;
    for (const record of encrypted) {
      try {
        decrypted.push(await decryptReading(record));
      } catch {
        failed++;
      }
    }
    readings = decrypted;
    renderHistory();
    if (failed) showToast(`${failed} lectura(s) no se pudieron abrir. Permanecen guardadas en el dispositivo.`);
  }

  async function saveReading(reading) {
    const encrypted = await encryptReading(reading);
    await putRecord(encrypted);
    const existingIndex = readings.findIndex(item => item.id === reading.id);
    if (existingIndex >= 0) readings[existingIndex] = reading;
    else readings.push(reading);
    renderHistory();
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, 3500);
  }

  function switchView(viewId) {
    document.querySelectorAll('.view-panel').forEach(view => { view.hidden = view.id !== viewId; });
    document.querySelectorAll('.tab').forEach(tab => {
      const active = tab.dataset.view === viewId;
      tab.classList.toggle('is-active', active);
      if (active) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
    if (viewId === 'history-view') $('history-title').focus();
  }

  function showApp() {
    authScreen.hidden = true;
    appShell.hidden = false;
    lastActivity = Date.now();
    switchView('capture-view');
    loadReadings().catch(() => showToast('No se pudo cargar el historial local.'));
    $('systolic').focus();
  }

  function showAuth(setup) {
    sessionKey = null;
    readings = [];
    historyList.replaceChildren();
    appShell.hidden = true;
    authScreen.hidden = false;
    createFirstPin = setup;
    authTitle.textContent = setup ? 'Crea tu PIN' : 'Desbloquea tus lecturas';
    authHelp.textContent = setup ? 'Elige un PIN numérico de cuatro dígitos y confírmalo.' : 'Escribe tu PIN de cuatro dígitos.';
    authSubmit.textContent = setup ? 'Crear PIN' : 'Desbloquear';
    confirmPinWrap.hidden = !setup;
    forgotPinButton.hidden = setup;
    authForm.reset();
    $('pin-error').textContent = '';
    $('pin-error').removeAttribute('aria-invalid');
    $('pin-confirm-error').textContent = '';
    authSummary.hidden = true;
    authSummary.textContent = '';
    pinInput.focus();
    updateAuthLockout();
  }

  function clearPinInputs() {
    pinInput.value = '';
    confirmPinInput.value = '';
  }

  function setAuthError(message) {
    $('pin-error').textContent = message;
    pinInput.setAttribute('aria-invalid', 'true');
  }

  async function updateAuthLockout() {
    const control = await getControl().catch(() => null);
    blockUntil = control?.blockedUntil || 0;
    const remaining = Math.max(0, Math.ceil((blockUntil - Date.now()) / 1000));
    if (remaining > 0) {
      authSubmit.disabled = true;
      setAuthError(`Demasiados intentos. Intenta de nuevo en ${remaining} segundos.`);
    } else {
      authSubmit.disabled = false;
      if ($('pin-error').textContent.startsWith('Demasiados intentos.')) {
        $('pin-error').textContent = '';
        pinInput.removeAttribute('aria-invalid');
      }
    }
  }

  async function incrementFailedAttempt() {
    const current = await getControl().catch(() => null) || { failedCount: 0, blockedUntil: 0 };
    let failedCount = (current.failedCount || 0) + 1;
    let blockedUntil = 0;
    if (failedCount >= 5) {
      failedCount = 0;
      blockedUntil = Date.now() + LOCKOUT_MS;
    }
    await putControl({ key: 'auth', failedCount, blockedUntil });
    blockUntil = blockedUntil;
    if (blockedUntil) setAuthError('Se alcanzaron cinco intentos. El acceso se bloqueó durante treinta segundos.');
    else setAuthError('El PIN no es correcto. Intenta de nuevo.');
    clearPinInputs();
    await updateAuthLockout();
  }

  async function processAuth(event) {
    event.preventDefault();
    $('pin-error').textContent = '';
    $('pin-confirm-error').textContent = '';
    pinInput.removeAttribute('aria-invalid');
    confirmPinInput.removeAttribute('aria-invalid');
    authSummary.hidden = true;
    if (Date.now() < blockUntil) {
      await updateAuthLockout();
      return;
    }
    const pin = pinInput.value;
    if (!/^\d{4}$/.test(pin)) {
      setAuthError('Ingresa un PIN numérico de cuatro dígitos.');
      pinInput.focus();
      return;
    }
    if (createFirstPin) {
      if (confirmPinInput.value !== pin) {
        $('pin-confirm-error').textContent = 'Los PIN no coinciden.';
        confirmPinInput.setAttribute('aria-invalid', 'true');
        confirmPinInput.focus();
        clearPinInputs();
        return;
      }
      authSubmit.disabled = true;
      authHelp.textContent = 'Preparando el cifrado local…';
      try {
        await createVault(pin);
        clearPinInputs();
        showApp();
      } catch {
        setAuthError('No se pudo crear el almacenamiento cifrado. Revisa que el navegador permita almacenamiento local.');
        clearPinInputs();
      } finally {
        authSubmit.disabled = false;
      }
      return;
    }
    authSubmit.disabled = true;
    authHelp.textContent = 'Comprobando PIN…';
    try {
      await unlockVault(pin);
      await putControl({ key: 'auth', failedCount: 0, blockedUntil: 0 });
      clearPinInputs();
      authHelp.textContent = 'Escribe tu PIN de cuatro dígitos.';
      showApp();
    } catch {
      authHelp.textContent = 'Escribe tu PIN de cuatro dígitos.';
      await incrementFailedAttempt();
    } finally {
      authSubmit.disabled = false;
    }
  }

  function lockSession() {
    sessionKey = null;
    readings = [];
    if (detailDialog.open) detailDialog.close();
    if (editDialog.open) editDialog.close();
    if (deleteDialog.open) deleteDialog.close();
    if (resetDialog.open) resetDialog.close();
    readingForm.reset();
    $('edit-form').reset();
    historyList.replaceChildren();
    currentDetailId = null;
    currentEditId = null;
    currentDeleteId = null;
    showAuth(false);
  }

  async function resetVault() {
    if (!db) return;
    db.close();
    sessionKey = null;
    readings = [];
    return new Promise((resolve, reject) => {
      const request = indexedDB.deleteDatabase(DB_NAME);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error || new Error('No se pudo borrar el almacenamiento local.'));
      request.onblocked = () => reject(new Error('Cierra otras pestañas de T/Agenda e inténtalo de nuevo.'));
    });
  }

  function openEdit(id) {
    const reading = readings.find(item => item.id === id);
    if (!reading) return;
    currentEditId = id;
    $('edit-date').textContent = formatDate(reading.timestampUtc);
    $('edit-systolic').value = String(reading.systolic);
    $('edit-diastolic').value = String(reading.diastolic);
    $('edit-pulse').value = String(reading.pulse);
    clearFieldErrors(editSpecs, $('edit-summary'));
    editDialog.showModal();
    $('edit-systolic').focus();
  }

  function openReadingDetail(id) {
    const reading = readings.find(item => item.id === id);
    if (!reading) return;
    currentDetailId = id;
    $('reading-detail-time').textContent = formatDate(reading.timestampUtc);
    $('reading-detail-systolic').textContent = `${reading.systolic} mmHg`;
    $('reading-detail-diastolic').textContent = `${reading.diastolic} mmHg`;
    $('reading-detail-pulse').textContent = `${reading.pulse} latidos por minuto`;
    const status = reading.diastolic >= reading.systolic
        ? { code: 'neutral', label: 'Lectura no válida' }
        : classify(reading.systolic, reading.diastolic);
    const statusElement = $('reading-detail-status');
    statusElement.className = `status-pill status-${status.code}`;
    statusElement.textContent = `Estado → ${status.label}`;
    detailDialog.showModal();
    $('reading-detail-title').focus();
  }

  function openDelete(id) {
    currentDeleteId = id;
    deleteDialog.showModal();
    $('confirm-delete').focus();
  }

  async function saveEditedReading(event) {
    event.preventDefault();
    const values = readForm(editSpecs, $('edit-summary'));
    if (!values) return;
    const original = readings.find(item => item.id === currentEditId);
    if (!original) return;
    try {
      await saveReading({ ...original, ...values });
      editDialog.close();
      $('history-title').focus();
      showToast('Lectura actualizada.');
    } catch {
      showToast('No se pudo guardar el cambio cifrado.');
    }
  }

  function validatePinField(input, error) {
    error.textContent = '';
    input.removeAttribute('aria-invalid');
    if (!/^\d{4}$/.test(input.value)) {
      error.textContent = 'Ingresa un PIN numérico de cuatro dígitos.';
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return false;
    }
    return true;
  }

  function watchActivity() {
    if (sessionKey) lastActivity = Date.now();
  }

  document.addEventListener('pointerdown', watchActivity, { passive: true });
  document.addEventListener('keydown', watchActivity);
  document.addEventListener('touchstart', watchActivity, { passive: true });
  window.addEventListener('beforeunload', () => { sessionKey = null; readings = []; });

  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (isStandalone()) installButtons.forEach(button => { button.hidden = true; });

  window.addEventListener('beforeinstallprompt', event => {
    if (isStandalone()) return;
    event.preventDefault();
    deferredInstallPrompt = event;
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    installButtons.forEach(button => { button.hidden = true; });
    showToast('T/Agenda se instaló en este dispositivo.');
  });
  installButtons.forEach(button => button.addEventListener('click', async () => {
    if (!deferredInstallPrompt) {
      showToast('Para instalar T/Agenda, abre el menú ⋮ de Chrome y elige “Instalar app”.');
      return;
    }
    const installPrompt = deferredInstallPrompt;
    deferredInstallPrompt = null;
    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        installButtons.forEach(installButton => { installButton.hidden = true; });
        showToast('T/Agenda se agregó a la pantalla de inicio.');
      } else {
        showToast('No se instaló T/Agenda. Puedes intentarlo desde el menú ⋮ de Chrome.');
      }
    } catch {
      showToast('Chrome no pudo abrir la instalación. Usa el menú ⋮ de Chrome para instalar T/Agenda.');
    }
  }));

  authForm.addEventListener('submit', processAuth);
  readingForm.addEventListener('submit', async event => {
    event.preventDefault();
    const values = readForm(fieldSpecs, readingSummary);
    if (!values) return;
    try {
      await saveReading({ ...values, timestampUtc: new Date().toISOString() });
      readingForm.reset();
      clearFieldErrors(fieldSpecs, readingSummary);
      switchView('history-view');
      showToast('Lectura guardada.');
    } catch {
      showToast('No se pudo guardar la lectura cifrada.');
    }
  });

  $('edit-form').addEventListener('submit', saveEditedReading);
  $('confirm-delete').addEventListener('click', async () => {
    if (!currentDeleteId) return;
    try {
      await deleteRecord(currentDeleteId);
      readings = readings.filter(item => item.id !== currentDeleteId);
      renderHistory();
      deleteDialog.close();
      showToast('Lectura eliminada.');
    } catch {
      showToast('No se pudo eliminar la lectura.');
    }
  });

  deleteDialog.addEventListener('close', () => {
    const returnId = currentDeleteId;
    currentDeleteId = null;
    if (!sessionKey) return;
    if (returnId && readings.some(reading => reading.id === returnId)) {
      openReadingDetail(returnId);
    } else {
      $('history-title').focus();
    }
  });

  $('detail-edit').addEventListener('click', () => {
    const id = currentDetailId;
    detailDialog.close();
    if (id) openEdit(id);
  });
  $('detail-delete').addEventListener('click', () => {
    const id = currentDetailId;
    detailDialog.close();
    if (id) openDelete(id);
  });

  $('lock-now').addEventListener('click', lockSession);
  document.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => switchView(tab.dataset.view)));
  document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => $(button.dataset.close).close()));
  forgotPinButton.addEventListener('click', () => {
    resetCheck.checked = false;
    resetConfirmButton.disabled = true;
    resetDialog.showModal();
    resetCheck.focus();
  });
  $('reset-from-about').addEventListener('click', () => {
    resetCheck.checked = false;
    resetConfirmButton.disabled = true;
    resetDialog.showModal();
    resetCheck.focus();
  });
  resetCheck.addEventListener('change', () => { resetConfirmButton.disabled = !resetCheck.checked; });
  resetConfirmButton.addEventListener('click', async () => {
    if (!resetCheck.checked) return;
    resetConfirmButton.disabled = true;
    try {
      await resetVault();
      location.reload();
    } catch {
      showToast('No se pudo borrar el almacenamiento. Cierra otras pestañas e inténtalo de nuevo.');
      resetDialog.close();
    }
  });

  setInterval(() => {
    if (sessionKey && Date.now() - lastActivity >= IDLE_MS) lockSession();
    if (authScreen.hidden === false && blockUntil > Date.now()) updateAuthLockout();
  }, 1000);

  async function init() {
    try {
      if (!window.isSecureContext || !crypto?.subtle || !indexedDB) {
        $('auth-help').textContent = 'Este navegador no ofrece el contexto seguro necesario para el almacenamiento cifrado.';
        authSubmit.disabled = true;
        forgotPinButton.hidden = true;
        return;
      }
      db = await openDatabase();
      vaultMeta = await getMeta('vault');
      showAuth(!vaultMeta);
      if ('serviceWorker' in navigator && location.protocol !== 'file:') {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      }
    } catch {
      $('auth-help').textContent = 'No se pudo abrir el almacenamiento local. Cierra otras pestañas de T/Agenda y vuelve a cargar.';
      authSubmit.disabled = true;
      forgotPinButton.hidden = true;
    }
  }

  init();
})();
