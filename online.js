window.ChessOnline = (() => {
  let pc = null, dc = null, myRole = null, roomCode = null, handlers = {}, connected = false;

  // Несколько независимых STUN-серверов: сработает тот, который быстрее ответит
  const RTC_CFG = {
    iceServers: [
      { urls: 'stun:cloudflare.com' },
      { urls: 'stun:twilio.com' },
      { urls: 'stun:nextcloud.com' }
    ],
    iceCandidatePoolSize: 2
  };

  function cleanup() {
    if (dc) { try { dc.onopen = null; dc.onclose = null; dc.close(); } catch {} dc = null; }
    if (pc) { try { pc.onicecandidate = null; pc.onconnectionstatechange = null; pc.close(); } catch {} pc = null; }
    myRole = null; roomCode = null; connected = false;
  }

  function encodeSDP(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = '';
    bytes.forEach(b => bin += String.fromCharCode(b));
    return btoa(bin);
  }

  function decodeSDP(str) {
    const bin = atob(str.trim());
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  // Ждём не дольше 400 мс после появления первого сетевого адреса, чтобы не зависать
  function waitIceFast(peerConn) {
    return new Promise(res => {
      let done = false;
      const finish = () => { if (!done) { done = true; res(); } };
      const maxTimer = setTimeout(finish, 1200);
      peerConn.onicegatheringstatechange = () => {
        if (peerConn.iceGatheringState === 'complete') { clearTimeout(maxTimer); finish(); }
      };
      peerConn.onicecandidate = e => {
        if (!e.candidate) { clearTimeout(maxTimer); finish(); }
        else setTimeout(() => { clearTimeout(maxTimer); finish(); }, 350);
      };
    });
  }

  function setupChannel(channel, role) {
    dc = channel;
    dc.onopen = () => {
      if (connected) return;
      connected = true;
      if (handlers.onConnected) handlers.onConnected(role);
    };
    dc.onmessage = e => {
      let msg = null;
      try { msg = JSON.parse(e.data); } catch { return; }
      if (msg && handlers.onMessage) handlers.onMessage(msg);
    };
    dc.onclose = () => {
      if (connected) {
        cleanup();
        if (handlers.onDisconnect) handlers.onDisconnect();
      }
    };
  }

  // Шаг 1: Создатель игры генерирует код приглашения
  async function hostRoom(cb) {
    handlers = cb; cleanup();
    myRole = 'host';
    roomCode = String(Math.floor(1000 + Math.random() * 9000));
    pc = new RTCPeerConnection(RTC_CFG);
    const channel = pc.createDataChannel('chess', { ordered: true });
    setupChannel(channel, 'host');

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    await waitIceFast(pc);

    const inviteToken = encodeSDP({ c: roomCode, s: pc.localDescription });
    if (handlers.onCreated) handlers.onCreated(inviteToken);
  }

  // Шаг 2: Друг принимает приглашение и получает ответный код
  async function joinRoom(inviteToken, cb) {
    handlers = cb; cleanup();
    if (!inviteToken || !inviteToken.trim()) throw new Error('Вставьте код приглашения');
    let parsed;
    try { parsed = decodeSDP(inviteToken); } catch { throw new Error('Неверный код приглашения'); }

    myRole = 'guest';
    roomCode = parsed.c || '0000';
    pc = new RTCPeerConnection(RTC_CFG);
    pc.ondatachannel = e => setupChannel(e.channel, 'guest');

    await pc.setRemoteDescription(new RTCSessionDescription(parsed.s));
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    await waitIceFast(pc);

    const answerToken = encodeSDP({ s: pc.localDescription });
    if (handlers.onAnswerReady) handlers.onAnswerReady(answerToken);
  }

  // Шаг 3: Создатель принимает ответ друга -> мгновенное соединение
  async function acceptAnswer(answerToken) {
    if (!pc || !answerToken || !answerToken.trim()) throw new Error('Вставьте ответный код');
    let parsed;
    try { parsed = decodeSDP(answerToken); } catch { throw new Error('Неверный ответный код'); }
    await pc.setRemoteDescription(new RTCSessionDescription(parsed.s));
  }

  function send(data) {
    if (dc && dc.readyState === 'open') {
      dc.send(JSON.stringify(data));
    }
  }

  return { hostRoom, joinRoom, acceptAnswer, send, cleanup, isConnected: () => connected, getCode: () => roomCode, getRole: () => myRole };
})();
