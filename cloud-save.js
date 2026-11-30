/* Cookie Clicker - cuentas y guardado en la nube (Supabase)
   La clave publishable es pública. La seguridad depende de RLS en Supabase. */
(function () {
  'use strict';

  var SUPABASE_URL = 'https://xblopdyhzgqhcdpgetsg.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_gQNwHBSMl0e07XAL-8RMyw_WPgN78vF';
  var TABLE = 'cookie_clicker_saves';
  var client = null;
  var session = null;
  var syncBusy = false;
  var initialSyncFor = '';
  var postponedFor = '';
  var uploadTimer = 0;
  var gameHooked = false;
  var ui = {};

  function byId(id) { return document.getElementById(id); }
  function status(message, isError) {
    if (!ui.status) return;
    ui.status.textContent = message;
    ui.status.style.color = isError ? '#ff8b8b' : '#b9e6b9';
  }
  function cloudIndicator(state) {
    if (!ui.open) return;
    var colors = {
      offline: ['#292929', '#aaa', 'Nube desconectada'],
      pending: ['#66521c', '#ffd66b', 'Cuenta conectada; sincronización pendiente'],
      syncing: ['#174b70', '#8fd3ff', 'Sincronizando con la nube…'],
      saved: ['#176b35', '#baffc8', 'Partida guardada en la nube'],
      error: ['#702727', '#ffc0c0', 'Error de sincronización']
    };
    var color = colors[state] || colors.offline;
    ui.open.style.background = color[0];
    ui.open.style.borderColor = color[1];
    ui.open.style.color = '#fff';
    ui.open.title = color[2];
  }
  function showPanel(show) {
    if (ui.panel) ui.panel.style.display = show ? 'block' : 'none';
  }
  function setSignedIn(user) {
    session = user ? session : null;
    if (ui.account) ui.account.textContent = user ? ('Cuenta: ' + (user.email || 'conectada')) : 'No has iniciado sesión';
    if (ui.authButtons) ui.authButtons.style.display = user ? 'none' : 'block';
    if (ui.signedButtons) ui.signedButtons.style.display = user ? 'block' : 'none';
    if (ui.email) ui.email.value = user && user.email ? user.email : (ui.email.value || '');
    if (ui.password) ui.password.value = '';
  }
  function makeUI() {
    if (byId('ccCloudOpen')) return;
    var style = document.createElement('style');
    style.id = 'ccCloudStyles';
    style.textContent =
      '#ccCloudOpen{position:fixed;right:10px;bottom:12px;z-index:2147483000;padding:8px 12px;border:1px solid #aaa;border-radius:7px;background:rgba(20,20,20,.94);color:#fff;font:12px Tahoma,Arial;box-shadow:0 2px 8px #000;}' +
      '#ccCloudPanel{display:none;position:fixed;right:10px;bottom:56px;z-index:2147483001;width:min(340px,calc(100vw - 20px));max-height:78vh;overflow:auto;box-sizing:border-box;padding:14px;border:1px solid #777;border-radius:9px;background:#171717;color:#eee;font:13px Tahoma,Arial;box-shadow:0 4px 22px #000;}' +
      '#ccCloudPanel h3{margin:0 0 8px;font-size:18px;color:#fff;}' +
      '#ccCloudPanel p{margin:7px 0;line-height:1.35;}' +
      '#ccCloudPanel input{display:block;box-sizing:border-box;width:100%;margin:7px 0;padding:9px;border:1px solid #666;border-radius:5px;background:#090909;color:#fff;font:14px Tahoma,Arial;}' +
      '#ccCloudPanel button{margin:4px 4px 4px 0;padding:8px 10px;border:1px solid #888;border-radius:5px;background:#292929;color:#fff;font:12px Tahoma,Arial;}' +
      '#ccCloudPanel button:active{background:#444;}' +
      '#ccCloudStatus{min-height:18px;overflow-wrap:anywhere;}' +
      '#ccSaveChoice{position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483002;display:flex;padding:12px;box-sizing:border-box;background:rgba(0,0,0,.78);font-family:Merriweather,Georgia,serif;text-align:center;}' +
      '#ccSaveChoice .ccBox{position:relative;margin:auto;width:100%;max-width:560px;max-height:100%;overflow:auto;box-sizing:border-box;padding:14px 12px;line-height:1.35;}' +
      '#ccSaveChoice h3{margin:0 0 6px;font-size:19px;color:#fff;text-shadow:0 0 6px rgba(255,255,200,.5),0 2px 4px #000;}' +
      '#ccSaveChoice p{margin:0 0 10px;font-size:12px;}' +
      '#ccSaveChoice .ccCards{display:flex;flex-wrap:wrap;gap:10px;}' +
      '#ccSaveChoice .ccCard{flex:1 1 220px;box-sizing:border-box;padding:9px 10px;border:1px solid;border-color:#ece2b6 #875526 #733726 #dfbc9a;border-radius:4px;background:rgba(0,0,0,.45);box-shadow:0 0 6px #000 inset;}' +
      '#ccSaveChoice .ccCardTitle{font-size:15px;font-weight:bold;color:#fff;}' +
      '#ccSaveChoice .ccBest{display:inline-block;margin-top:3px;padding:1px 8px;border:1px solid #6f6;border-radius:8px;font-size:11px;color:#6f6;}' +
      '#ccSaveChoice .ccBig{margin-top:4px;font-size:18px;font-weight:bold;color:#fff;}' +
      '#ccSaveChoice .ccSmall{font-size:11px;color:#999;}' +
      '#ccSaveChoice .ccRow{display:flex;justify-content:space-between;gap:8px;margin-top:3px;font-size:11px;text-align:left;}' +
      '#ccSaveChoice .ccRow b{color:#fff;text-align:right;}' +
      '#ccSaveChoice a.option{display:block;margin:9px 0 0;padding:10px;font-size:15px;font-weight:bold;font-variant:small-caps;color:#fff;}' +
      '#ccSaveChoice a.ccLater{display:inline-block;margin:10px 0 5px;padding:7px 14px;font-size:13px;}';
    document.head.appendChild(style);

    var open = document.createElement('button');
    open.id = 'ccCloudOpen';
    open.type = 'button';
    open.textContent = '☁ Cuenta';
    open.style.transition = 'background .2s,border-color .2s';
    open.addEventListener('click', function () { showPanel(true); });

    var panel = document.createElement('div');
    panel.id = 'ccCloudPanel';
    panel.innerHTML =
      '<h3>Cuenta y guardado</h3>' +
      '<p id="ccCloudAccount">No has iniciado sesión</p>' +
      '<p id="ccCloudStatus" aria-live="polite">Conectando con el servicio…</p>' +
      '<label for="ccCloudEmail">Correo electrónico</label>' +
      '<input id="ccCloudEmail" type="email" autocomplete="email" placeholder="tu correo">' +
      '<label for="ccCloudPassword">Contraseña</label>' +
      '<input id="ccCloudPassword" type="password" autocomplete="current-password" placeholder="Mínimo 8 caracteres">' +
      '<div id="ccCloudAuthButtons">' +
        '<button type="button" id="ccCloudSignIn">Iniciar sesión</button>' +
        '<button type="button" id="ccCloudSignUp">Crear cuenta</button>' +
        '<button type="button" id="ccCloudReset">Recuperar contraseña</button>' +
      '</div>' +
      '<div id="ccCloudRecovery" style="display:none">' +
        '<button type="button" id="ccCloudUpdatePassword">Guardar nueva contraseña</button>' +
      '</div>' +
      '<div id="ccCloudSignedButtons" style="display:none">' +
        '<button type="button" id="ccCloudSync">Sincronizar ahora</button>' +
        '<button type="button" id="ccCloudSignOut">Cerrar sesión</button>' +
      '</div>' +
      '<button type="button" id="ccCloudClose">Cerrar</button>' +
      '<p style="font-size:11px;color:#aaa">Tu partida también se conserva en este dispositivo. No compartas tu contraseña.</p>';
    document.body.appendChild(open);
    document.body.appendChild(panel);

    ui.open = open;
    ui.panel = panel;
    ui.account = byId('ccCloudAccount');
    ui.status = byId('ccCloudStatus');
    ui.email = byId('ccCloudEmail');
    ui.password = byId('ccCloudPassword');
    ui.authButtons = byId('ccCloudAuthButtons');
    ui.signedButtons = byId('ccCloudSignedButtons');
    ui.recovery = byId('ccCloudRecovery');

    byId('ccCloudClose').addEventListener('click', function () { showPanel(false); });
    byId('ccCloudSignIn').addEventListener('click', signIn);
    byId('ccCloudSignUp').addEventListener('click', signUp);
    byId('ccCloudReset').addEventListener('click', resetPassword);
    byId('ccCloudUpdatePassword').addEventListener('click', updatePassword);
    byId('ccCloudSignOut').addEventListener('click', signOut);
    byId('ccCloudSync').addEventListener('click', function () { syncInitial(true); });
    setSignedIn(null);
  }

  function getEmailPassword() {
    var email = (ui.email.value || '').trim();
    var password = ui.password.value || '';
    if (!email || email.indexOf('@') < 1) throw new Error('Escribe un correo electrónico válido.');
    if (password.length < 8) throw new Error('La contraseña debe tener al menos 8 caracteres.');
    return { email: email, password: password };
  }

  async function signIn() {
    try {
      var credentials = getEmailPassword();
      status('Iniciando sesión…');
      var result = await client.auth.signInWithPassword(credentials);
      if (result.error) throw result.error;
      session = result.data.session;
      status('Sesión iniciada. Comprobando tu partida…');
      await syncInitial(true);
    } catch (error) { status(error.message || 'No se pudo iniciar sesión.', true); }
  }

  async function signUp() {
    try {
      var credentials = getEmailPassword();
      status('Creando tu cuenta…');
      var result = await client.auth.signUp({
        email: credentials.email,
        password: credentials.password,
        options: { emailRedirectTo: window.location.origin + window.location.pathname }
      });
      if (result.error) throw result.error;
      if (result.data.session) {
        session = result.data.session;
        status('Cuenta creada. Preparando la sincronización…');
        await syncInitial(true);
      } else {
        status('Cuenta creada. Revisa tu correo y confirma la dirección antes de iniciar sesión.');
      }
    } catch (error) { status(error.message || 'No se pudo crear la cuenta.', true); }
  }

  async function resetPassword() {
    try {
      var email = (ui.email.value || '').trim();
      if (!email || email.indexOf('@') < 1) throw new Error('Escribe primero tu correo electrónico.');
      status('Enviando correo de recuperación…');
      var result = await client.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + window.location.pathname
      });
      if (result.error) throw result.error;
      status('Si el correo está registrado, recibirás instrucciones para recuperar la contraseña.');
    } catch (error) { status(error.message || 'No se pudo enviar el correo.', true); }
  }

  async function updatePassword() {
    try {
      var password = ui.password.value || '';
      if (password.length < 8) throw new Error('La nueva contraseña debe tener al menos 8 caracteres.');
      status('Actualizando contraseña…');
      var result = await client.auth.updateUser({ password: password });
      if (result.error) throw result.error;
      ui.password.value = '';
      ui.recovery.style.display = 'none';
      ui.authButtons.style.display = session ? 'none' : 'block';
      ui.signedButtons.style.display = session ? 'block' : 'none';
      status('Contraseña actualizada correctamente.');
    } catch (error) { status(error.message || 'No se pudo actualizar la contraseña.', true); }
  }

  async function signOut() {
    try {
      status('Cerrando sesión…');
      var result = await client.auth.signOut();
      if (result.error) throw result.error;
      session = null;
      cloudIndicator('offline');
      initialSyncFor = '';
      postponedFor = '';
      setSignedIn(null);
      status('Sesión cerrada. Tu partida local sigue guardada en este dispositivo.');
    } catch (error) { status(error.message || 'No se pudo cerrar sesión.', true); }
  }

  function localStoredSave() {
    try {
      var stored = window.Game && Game.SaveTo ? localStorage.getItem(Game.SaveTo) : '';
      if (!stored) return null;
      return { save_data: stored, save_time: saveTimestamp(stored) };
    } catch (e) { return null; }
  }

  function saveTimestamp(save) {
    try {
      var packed = unescape(save).split('!END!')[0];
      var decoded = b64_to_utf8(packed);
      var parts = decoded.split('|');
      var details = (parts[2] || '').split(';');
      var stamp = parseInt(details[2], 10);
      return isFinite(stamp) ? stamp : 0;
    } catch (e) { return 0; }
  }

  function currentSave() {
    if (!window.Game || !Game.ready || typeof Game.WriteSave !== 'function') return null;
    var data = Game.WriteSave(1);
    if (!data || data.length < 20) return null;
    return { save_data: data, save_time: saveTimestamp(data) };
  }

  async function uploadCurrentSave() {
    if (!session || !session.user || !client) return;
    // Se sube la misma copia guardada en el dispositivo. Generar otra daría una hora
    // posterior y la nube parecería "más reciente" en el siguiente inicio.
    var snapshot = localStoredSave() || currentSave();
    if (!snapshot) return;
    var result = await client.from(TABLE).upsert({
      user_id: session.user.id,
      save_data: snapshot.save_data,
      save_time: snapshot.save_time,
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' });
    if (result.error) throw result.error;
  }

  async function fetchCloudRow(userId) {
    var result = await client.from(TABLE).select('save_data,save_time,updated_at').eq('user_id', userId).maybeSingle();
    if (result.error) throw result.error;
    return result.data;
  }

  // Datos de una partida para compararla. "total" son las galletas horneadas en toda
  // la historia (incluye ascensiones anteriores), así que mide el progreso real.
  function describeSave(save) {
    try {
      var parts = b64_to_utf8(unescape(save).split('!END!')[0]).split('|');
      var run = parts[2].split(';');
      var stats = parts[4].split(';');
      var earned = parseFloat(stats[1]);
      if (!isFinite(earned)) return null;
      return {
        started: run[1],
        time: parseInt(run[2], 10) || 0,
        cookies: parseFloat(stats[0]) || 0,
        total: earned + (parseFloat(stats[8]) || 0),
        ascensions: parseInt(stats[14], 10) || 0
      };
    } catch (e) { return null; }
  }

  // 'upload': la del dispositivo puede reemplazar la nube sin perder nada.
  // 'same': son prácticamente la misma; no se toca ninguna.
  // 'ask': hay que preguntar.
  function compareSaves(local, cloud) {
    if (local.time >= cloud.time && local.total >= cloud.total) return 'upload';
    var sameRun = local.started === cloud.started;
    // Las versiones anteriores subían una copia tomada unos segundos después.
    if (sameRun && Math.abs(cloud.time - local.time) <= 15000 && cloud.total <= local.total * 1.01) return 'same';
    if (sameRun && cloud.total === local.total && cloud.cookies === local.cookies) return 'same';
    return 'ask';
  }

  function formatCookies(value) {
    return typeof window.Beautify === 'function' ? window.Beautify(value) : Math.floor(value).toLocaleString('es');
  }

  function formatDate(time) {
    if (!time) return 'sin fecha';
    return new Date(time).toLocaleString('es', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  }

  // Ventana con el estilo del juego. Devuelve 'local', 'cloud' o 'later'.
  function askWhichSave(local, cloud) {
    return new Promise(function (resolve) {
      var overlay = document.createElement('div');
      overlay.id = 'ccSaveChoice';

      function card(key, title, info, other) {
        return '<div class="ccCard">' +
          '<div class="ccCardTitle">' + title + '</div>' +
          (info.total > other.total ? '<div class="ccBest">Más avanzada</div>' : '') +
          '<div class="ccBig">' + formatCookies(info.cookies) + '</div>' +
          '<div class="ccSmall">galletas</div>' +
          '<div class="ccRow"><span>Horneadas en total</span><b>' + formatCookies(info.total) + '</b></div>' +
          '<div class="ccRow"><span>Ascensiones</span><b>' + info.ascensions + '</b></div>' +
          '<div class="ccRow"><span>Guardada</span><b>' + formatDate(info.time) + '</b></div>' +
          '<a href="#" class="option ccPick" data-choice="' + key + '">Usar esta</a>' +
        '</div>';
      }

      overlay.innerHTML =
        '<div class="framed ccBox" role="dialog" aria-modal="true" aria-labelledby="ccSaveChoiceTitle">' +
          '<h3 id="ccSaveChoiceTitle">¿Qué partida quieres usar?</h3>' +
          '<p>La nube y este dispositivo no coinciden. La que no elijas se reemplazará.</p>' +
          '<div class="ccCards">' +
            card('local', 'Este dispositivo', local, cloud) +
            card('cloud', 'Nube', cloud, local) +
          '</div>' +
          '<a href="#" class="option ccLater" data-choice="later">Decidir después</a>' +
          '<div class="ccSmall">Así no se reemplaza ninguna y la nube queda en pausa.</div>' +
        '</div>';

      var confirming = null;
      overlay.addEventListener('click', function (event) {
        var button = event.target.closest ? event.target.closest('[data-choice]') : null;
        if (!button) return;
        event.preventDefault();
        var choice = button.getAttribute('data-choice');
        var chosen = choice === 'local' ? local : cloud;
        var other = choice === 'local' ? cloud : local;
        if (typeof window.PlaySound === 'function') window.PlaySound('snd/tick.mp3');
        // Elegir la de menor progreso pide un segundo toque.
        if (choice !== 'later' && chosen.total < other.total && confirming !== button) {
          if (confirming) confirming.textContent = 'Usar esta';
          confirming = button;
          button.textContent = 'Tiene menos progreso. Toca otra vez';
          return;
        }
        overlay.remove();
        resolve(choice);
      });

      showPanel(false);
      document.body.appendChild(overlay);
    });
  }

  async function restoreCloudSave(row) {
    if (!row || !row.save_data) return false;
    var loaded = Game.LoadSave(row.save_data);
    if (!loaded) throw new Error('Supabase tiene una partida que Cookie Clicker no pudo cargar. No se modificó tu guardado local.');
    Game.WriteSave();
    return true;
  }

  async function syncInitial(manual) {
    if (!session || !session.user || !window.Game || !Game.ready || syncBusy) return;
    var userId = session.user.id;
    if (!manual && (initialSyncFor === userId || postponedFor === userId)) return;
    postponedFor = '';
    clearTimeout(uploadTimer);
    syncBusy = true;
    try {
      cloudIndicator('syncing');
      status('Revisando la partida de tu cuenta…');
      var row = await fetchCloudRow(userId);
      var local = localStoredSave();

      if (!row) {
        if (local) {
          await uploadCurrentSave();
          status('Tu partida de este dispositivo se guardó en la nube.');
        } else {
          Game.WriteSave();
          await uploadCurrentSave();
          status('Cuenta lista. Tu partida nueva ya está respaldada en la nube.');
        }
      } else if (!local) {
        await restoreCloudSave(row);
        status('Partida descargada de la nube en este dispositivo.');
      } else {
        var localInfo = describeSave(local.save_data);
        var cloudInfo = describeSave(row.save_data);
        if (!localInfo || !cloudInfo) throw new Error('No se pudo leer una de las partidas, así que no se cambió ninguna.');
        var action = compareSaves(localInfo, cloudInfo);
        if (action === 'upload') {
          await uploadCurrentSave();
          status('Tu partida ya está sincronizada.');
        } else if (action === 'same') {
          status('Tu partida ya está sincronizada.');
        } else {
          cloudIndicator('pending');
          var choice = await askWhichSave(localInfo, cloudInfo);
          if (!session || !session.user || session.user.id !== userId) return;
          if (choice === 'later') {
            postponedFor = userId;
            initialSyncFor = '';
            status('Sincronización en pausa. Toca «Sincronizar ahora» para elegir.');
            return;
          }
          if (choice === 'cloud') {
            await restoreCloudSave(row);
            status('Partida de la nube cargada y guardada en este dispositivo.');
          } else {
            await uploadCurrentSave();
            status('Se conservó la partida de este dispositivo y se subió a la nube.');
          }
        }
      }
      initialSyncFor = userId;
      cloudIndicator('saved');
    } catch (error) {
      cloudIndicator('error');
      status((error.message || 'No se pudo sincronizar.') + ' Tu partida local no se ha borrado.', true);
    } finally {
      syncBusy = false;
    }
  }

  function queueUpload() {
    if (!session || !session.user || syncBusy) return;
    clearTimeout(uploadTimer);
    uploadTimer = setTimeout(autoUpload, 1800);
  }

  async function autoUpload() {
    if (!session || !session.user || syncBusy) return;
    var userId = session.user.id;
    if (postponedFor === userId) return;
    // Nunca subir antes de haber comparado con la nube.
    if (initialSyncFor !== userId) return syncInitial(false);
    var conflict = false;
    syncBusy = true;
    try {
      cloudIndicator('syncing');
      // Otro dispositivo pudo guardar algo más avanzado desde la última vez.
      var row = await fetchCloudRow(userId);
      var local = localStoredSave() || currentSave();
      var action = 'upload';
      if (row && local) {
        var localInfo = describeSave(local.save_data);
        var cloudInfo = describeSave(row.save_data);
        if (!localInfo || !cloudInfo) throw new Error('No se pudo leer una de las partidas.');
        action = compareSaves(localInfo, cloudInfo);
      }
      if (action === 'ask') {
        conflict = true;
      } else {
        if (action === 'upload') await uploadCurrentSave();
        cloudIndicator('saved');
        status('Guardado en la nube actualizado.');
      }
    } catch (error) {
      cloudIndicator('error');
      status('No se pudo actualizar la nube: ' + (error.message || 'error de conexión') + '. El guardado local sigue activo.', true);
    } finally {
      syncBusy = false;
    }
    if (conflict) await syncInitial(true);
  }

  function installGameHook() {
    if (gameHooked || !window.Game || !Game.ready || typeof Game.WriteSave !== 'function') return;
    var originalWriteSave = Game.WriteSave;
    Game.WriteSave = function (type) {
      var result = originalWriteSave.apply(this, arguments);
      if (typeof type === 'undefined' || type === 0 || type === null) queueUpload();
      return result;
    };
    gameHooked = true;
    if (session) syncInitial(false);
  }

  async function init() {
    makeUI();
    if (!window.supabase || !window.supabase.createClient) {
      status('No se pudo cargar la librería de Supabase. Comprueba tu conexión.', true);
      return;
    }
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });

    client.auth.onAuthStateChange(function (event, nextSession) {
      session = nextSession;
      setSignedIn(nextSession && nextSession.user ? nextSession.user : null);
      if (event === 'PASSWORD_RECOVERY') {
        showPanel(true);
        ui.authButtons.style.display = 'none';
        ui.signedButtons.style.display = 'none';
        ui.recovery.style.display = 'block';
        ui.password.value = '';
        ui.password.placeholder = 'Escribe tu nueva contraseña';
        status('Enlace de recuperación válido. Escribe una nueva contraseña.');
      }
      if (nextSession && nextSession.user) {
        cloudIndicator('pending');
        setTimeout(function () { syncInitial(false); }, 0);
      } else {
        initialSyncFor = '';
        postponedFor = '';
        cloudIndicator('offline');
        if (event === 'SIGNED_OUT') status('Sesión cerrada. Tu partida local sigue guardada.');
      }
    });

    var auth = await client.auth.getSession();
    if (auth.error) {
      status('No se pudo comprobar la sesión: ' + auth.error.message, true);
      return;
    }
    session = auth.data.session;
    setSignedIn(session && session.user ? session.user : null);
    if (session) {
      cloudIndicator('pending');
      status('Cuenta conectada. Esperando a que termine de cargar la partida…');
    } else {
      cloudIndicator('offline');
      status('Puedes crear una cuenta o iniciar sesión para guardar en la nube.');
    }

    window.addEventListener('online', function () {
      if (session) syncInitial(true);
    });

    var attempts = 0;
    var waitForGame = setInterval(function () {
      attempts++;
      installGameHook();
      if (window.Game && Game.ready && gameHooked) {
        clearInterval(waitForGame);
        setTimeout(function () { if (session) syncInitial(false); }, 1300);
      } else if (attempts > 240) {
        clearInterval(waitForGame);
        status('El juego tardó demasiado en iniciar. Recarga la página para volver a intentarlo.', true);
      }
    }, 250);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();