/* S4S IT website assistant: chat and voice window for the AI assistant.
   Nothing is sent to the assistant service until the visitor opens the window
   and sends a message or starts a call. */
(function () {
  'use strict';
  if (window.S4SAssistant) return;

  var AGENT_ID = 'agent_5401mb0815f1ff4rvr89030xjm45';
  var SDK_SRC = '/assets/assistant-sdk.js?v=1.45.0';
  var WHATSAPP = 'https://wa.me/14422620343';
  var LINK_HOSTS = ['s4sit.com', 'www.s4sit.com', 'wa.me'];
  var SERVICES = ['AI chat or voice agent', 'Done-for-you online shop', 'Photos and video', 'Ads and marketing',
    'Website or online store', 'Automation or software', 'Selling into India', 'Not sure yet'];

  var TEXT = {
    en: {
      name: 'English', title: 'Tara, S4S IT assistant', sub: 'AI assistant. Chat or talk.',
      hello: ['Good morning', 'Good afternoon', 'Good afternoon', 'Good evening'],
      greeting: "I'm Tara, the S4S IT AI assistant. What would you like help with?",
      notice: "You are talking to an AI, not a person. Messages are saved so our team can follow up. Please don't share passwords, card details or codes.",
      privacy: 'Privacy policy', placeholder: 'Type your message', send: 'Send', talk: 'Talk', end: 'End call',
      mute: 'Mute', unmute: 'Unmute', close: 'Close', language: 'Language', whatsapp: 'WhatsApp us',
      connecting: 'Connecting', listening: 'Listening', speaking: 'Speaking', typing: 'The assistant is typing',
      callStarted: 'Voice call started. Speak when you are ready.', callEnded: 'Voice call ended.',
      ended: 'This conversation has ended. Send a message to start a new one.',
      failed: "The assistant couldn't connect. Please try again, or message us on WhatsApp.",
      mic: 'The microphone is blocked or missing. You can type instead.',
      blocked: "I can't help with that message. You can ask about our services, or message the team on WhatsApp.",
      resume: 'Okay, we can talk now. Please go ahead.',
      chips: [['AI chat agent', 'I want an AI chat agent for my shop.'], ['AI voice agent', 'I want an AI voice agent to handle calls.'],
        ['Ads', 'I need help running ads.'], ['Website or store', 'I need a website or online store.'], ['Automation', 'I want to automate work in my business.']]
    },
    bn: {
      name: 'বাংলা', title: 'তারা, S4S IT অ্যাসিস্ট্যান্ট', sub: 'এআই। লিখুন বা কথা বলুন।',
      hello: ['শুভ সকাল', 'শুভ দুপুর', 'শুভ বিকেল', 'শুভ সন্ধ্যা'],
      greeting: 'আমি তারা, S4S IT-এর এআই অ্যাসিস্ট্যান্ট। আপনার কোন কাজে সাহায্য দরকার?',
      notice: 'আপনি একটি এআই-এর সাথে কথা বলছেন, কোনো মানুষের সাথে নয়। আমাদের টিম যেন যোগাযোগ করতে পারে, সে জন্য মেসেজ সংরক্ষণ করা হয়। পাসওয়ার্ড, কার্ডের তথ্য বা কোড শেয়ার করবেন না।',
      privacy: 'প্রাইভেসি পলিসি', placeholder: 'আপনার মেসেজ লিখুন', send: 'পাঠান', talk: 'কথা বলুন', end: 'কল শেষ করুন',
      mute: 'মিউট', unmute: 'আনমিউট', close: 'বন্ধ করুন', language: 'ভাষা', whatsapp: 'হোয়াটসঅ্যাপ করুন',
      connecting: 'সংযুক্ত হচ্ছে', listening: 'শুনছি', speaking: 'বলছি', typing: 'অ্যাসিস্ট্যান্ট লিখছে',
      callStarted: 'ভয়েস কল শুরু হয়েছে। প্রস্তুত হলে কথা বলুন।', callEnded: 'ভয়েস কল শেষ হয়েছে।',
      ended: 'এই কথোপকথন শেষ হয়েছে। নতুন করে শুরু করতে মেসেজ পাঠান।',
      failed: 'অ্যাসিস্ট্যান্ট সংযুক্ত হতে পারেনি। আবার চেষ্টা করুন, অথবা হোয়াটসঅ্যাপে মেসেজ দিন।',
      mic: 'মাইক্রোফোন বন্ধ আছে বা পাওয়া যায়নি। আপনি লিখে জানাতে পারেন।',
      blocked: 'এই মেসেজে আমি সাহায্য করতে পারছি না। আমাদের সেবা নিয়ে জিজ্ঞেস করতে পারেন, অথবা টিমকে হোয়াটসঅ্যাপে মেসেজ দিন।',
      resume: 'ঠিক আছে, এখন কথা বলা যাবে। বলুন।',
      chips: [['এআই চ্যাট এজেন্ট', 'আমার শপের জন্য একটি এআই চ্যাট এজেন্ট চাই।'], ['এআই ভয়েস এজেন্ট', 'কল সামলানোর জন্য একটি এআই ভয়েস এজেন্ট চাই।'],
        ['অ্যাডস', 'অ্যাড চালাতে সাহায্য দরকার।'], ['ওয়েবসাইট বা স্টোর', 'একটি ওয়েবসাইট বা অনলাইন স্টোর দরকার।'], ['অটোমেশন', 'আমার ব্যবসার কাজ অটোমেট করতে চাই।']]
    },
    hi: {
      name: 'हिन्दी', title: 'तारा, S4S IT असिस्टेंट', sub: 'एआई। लिखें या बात करें।',
      hello: ['सुप्रभात', 'नमस्ते', 'नमस्ते', 'शुभ संध्या'],
      greeting: 'मैं तारा हूँ, S4S IT की एआई असिस्टेंट। आपको किस काम में मदद चाहिए?',
      notice: 'आप एक एआई से बात कर रहे हैं, किसी इंसान से नहीं। संदेश सेव किए जाते हैं ताकि हमारी टीम आपसे संपर्क कर सके। पासवर्ड, कार्ड की जानकारी या कोड साझा न करें।',
      privacy: 'प्राइवेसी पॉलिसी', placeholder: 'अपना संदेश लिखें', send: 'भेजें', talk: 'बात करें', end: 'कॉल समाप्त करें',
      mute: 'म्यूट', unmute: 'अनम्यूट', close: 'बंद करें', language: 'भाषा', whatsapp: 'व्हाट्सऐप करें',
      connecting: 'कनेक्ट हो रहा है', listening: 'सुन रहा हूँ', speaking: 'बोल रहा हूँ', typing: 'असिस्टेंट लिख रहा है',
      callStarted: 'वॉइस कॉल शुरू हो गई है। तैयार होने पर बोलें।', callEnded: 'वॉइस कॉल समाप्त हो गई।',
      ended: 'यह बातचीत समाप्त हो गई है। नई बातचीत के लिए संदेश भेजें।',
      failed: 'असिस्टेंट कनेक्ट नहीं हो सका। दोबारा कोशिश करें, या हमें व्हाट्सऐप पर संदेश भेजें।',
      mic: 'माइक्रोफ़ोन बंद है या नहीं मिला। आप लिखकर बता सकते हैं।',
      blocked: 'इस संदेश में मैं मदद नहीं कर सकता। आप हमारी सेवाओं के बारे में पूछ सकते हैं, या टीम को व्हाट्सऐप पर संदेश भेजें।',
      resume: 'ठीक है, अब हम बात कर सकते हैं। बताइए।',
      chips: [['एआई चैट एजेंट', 'मुझे अपनी दुकान के लिए एआई चैट एजेंट चाहिए।'], ['एआई वॉइस एजेंट', 'मुझे कॉल संभालने के लिए एआई वॉइस एजेंट चाहिए।'],
        ['विज्ञापन', 'मुझे विज्ञापन चलाने में मदद चाहिए।'], ['वेबसाइट या स्टोर', 'मुझे वेबसाइट या ऑनलाइन स्टोर चाहिए।'], ['ऑटोमेशन', 'मैं अपने बिज़नेस का काम ऑटोमेट करना चाहता हूँ।']]
    }
  };

  var store = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };

  // A random id for this browser tab only, so one visit's chats are grouped. It is not a tracking id.
  function tabId() {
    var v = store.get('s4s-assistant-tab');
    if (!v) {
      v = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'tab-' + Date.now() + '-' + Math.random().toString(16).slice(2);
      store.set('s4s-assistant-tab', v);
    }
    return v;
  }

  function pickLang() {
    var saved = store.get('s4s-assistant-lang');
    if (saved && TEXT[saved]) return saved;
    var list = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var c = String(list[i]).toLowerCase().slice(0, 2);
      if (TEXT[c]) return c;
    }
    return 'en';
  }

  var lang = pickLang();
  var t = TEXT[lang];

  // The greeting follows the visitor's own clock: morning, midday, afternoon, evening.
  function greetingNow() {
    var hr = new Date().getHours();
    var part = hr >= 5 && hr < 12 ? 0 : hr >= 12 && hr < 15 ? 1 : hr >= 15 && hr < 18 ? 2 : 3;
    return t.hello[part] + '! ' + t.greeting;
  }
  var ui = null;        // DOM references, built on first open
  var conv = null;      // live conversation
  var mode = 'idle';    // idle | text | voice
  var starting = null;  // promise while a session is being started
  var sdk = null;       // promise for the assistant library
  var log = [];         // [{ role, text }] shown in this window
  var muted = false;
  var briefsSent = 0;
  var typingTimer = null;
  var lastFocus = null;
  var userEnded = false;
  var seq = 0;           // identifies the current session, so callbacks from a replaced one are ignored
  var guarded = false;   // the service refused the last message

  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    for (var k in attrs || {}) {
      if (k === 'text') el.textContent = attrs[k];
      else if (k === 'on') { for (var ev in attrs.on) el.addEventListener(ev, attrs.on[ev]); }
      else if (attrs[k] !== false && attrs[k] != null) el.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    }
    (children || []).forEach(function (c) { if (c) el.appendChild(c); });
    return el;
  }

  function icon(d) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2'); svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    d.split('|').forEach(function (p) {
      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', p); svg.appendChild(path);
    });
    return svg;
  }
  var ICON = {
    mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z|M5 11a7 7 0 0 0 14 0|M12 18v3',
    micOff: 'M9 9v3a3 3 0 0 0 5.1 2.1|M15 10V6a3 3 0 0 0-5.7-1.3|M5 11a7 7 0 0 0 11.5 5.4|M19 11a7 7 0 0 1-.5 2.6|M12 18v3|M4 4l16 16',
    send: 'M5 12h14|M13 6l6 6-6 6',
    close: 'M6 6l12 12|M18 6L6 18',
    phoneOff: 'M4 14c4.5-3.6 11.5-3.6 16 0l-1.6 2.6-3.4-1.4v-2.4a9 9 0 0 0-6 0v2.4l-3.4 1.4L4 14Z'
  };

  // Turn plain text into safe nodes. Only links to our own site, WhatsApp and our email become clickable.
  function richText(text) {
    var frag = document.createDocumentFragment();
    var re = /(https?:\/\/[^\s<>()]+[^\s<>().,!?;:'"])|(support@s4sit\.com)/g;
    var last = 0, m;
    text = String(text).replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '$2').replace(/\*\*([^*]+)\*\*/g, '$1');
    while ((m = re.exec(text))) {
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      var a = null;
      if (m[2]) a = h('a', { href: 'mailto:support@s4sit.com', text: m[2] });
      else {
        try {
          var u = new URL(m[1]);
          if (u.protocol === 'https:' && LINK_HOSTS.indexOf(u.hostname) > -1) a = h('a', { href: u.href, target: '_blank', rel: 'noopener', text: m[1] });
        } catch (e) { a = null; }
      }
      frag.appendChild(a || document.createTextNode(m[0]));
      last = m.index + m[0].length;
    }
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    return frag;
  }

  function scrollDown() { ui.list.scrollTop = ui.list.scrollHeight; }

  function addMessage(role, text) {
    if (!text) return;
    log.push({ role: role, text: text });
    var b = h('div', { 'class': 'ai-msg ai-' + role });
    b.appendChild(richText(text));
    ui.list.insertBefore(b, ui.typing);
    ui.chips.hidden = true;
    scrollDown();
  }

  function addNote(text, withWhatsApp) {
    var n = h('p', { 'class': 'ai-note', text: text });
    if (withWhatsApp) { n.appendChild(document.createTextNode(' ')); n.appendChild(h('a', { href: WHATSAPP, target: '_blank', rel: 'noopener', text: t.whatsapp })); }
    ui.list.insertBefore(n, ui.typing);
    scrollDown();
  }

  function setTyping(on) {
    clearTimeout(typingTimer);
    ui.typing.hidden = !on;
    if (on) {
      scrollDown();
      typingTimer = setTimeout(function () { if (!ui.typing.hidden) { setTyping(false); addNote(t.failed, true); } }, 45000);
    }
  }

  function setStatus(key) {
    ui.status.textContent = key ? t[key] : '';
    ui.status.hidden = !key;
  }

  function reflect() {
    var inCall = mode === 'voice';
    ui.panel.setAttribute('data-mode', mode);
    ui.talk.hidden = inCall;
    ui.end.hidden = !inCall;
    ui.mute.hidden = !inCall;
    ui.mute.setAttribute('aria-pressed', String(muted));
    ui.mute.setAttribute('aria-label', muted ? t.unmute : t.mute);
    ui.mute.replaceChildren(icon(muted ? ICON.micOff : ICON.mic));
    ui.lang.disabled = inCall || !!starting;
  }

  function loadSdk() {
    if (sdk) return sdk;
    sdk = new Promise(function (resolve, reject) {
      if (window.ElevenLabsClient) return resolve(window.ElevenLabsClient);
      var s = document.createElement('script');
      s.src = SDK_SRC; s.async = true;
      s.onload = function () { window.ElevenLabsClient ? resolve(window.ElevenLabsClient) : reject(new Error('assistant library missing')); };
      s.onerror = function () { reject(new Error('assistant library failed to load')); };
      document.head.appendChild(s);
    });
    sdk.catch(function () { sdk = null; });
    return sdk;
  }

  // Called by the assistant when the visitor has confirmed the brief and given a contact.
  function sendBrief(p) {
    p = p || {};
    var name = String(p.name || '').trim().slice(0, 120);
    var contact = String(p.contact || '').trim().slice(0, 160);
    var summary = String(p.summary || '').trim().slice(0, 3000);
    if (briefsSent >= 2) return Promise.resolve('error: limit reached. Ask the customer to contact the team directly.');
    if (!name || !contact || !summary) return Promise.resolve('error: name, contact and summary are all required.');
    var body = new URLSearchParams({
      'form-name': 'contact',
      name: name,
      business: String(p.business || '').trim().slice(0, 160),
      contact: contact,
      service: SERVICES.indexOf(p.service) > -1 ? p.service : 'Not sure yet',
      message: '[Sent by the website AI assistant]\n' + summary +
        (p.language ? '\nLanguage: ' + String(p.language).slice(0, 40) : '') + '\nPage: ' + location.pathname
    });
    return fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        briefsSent++;
        return 'sent';
      })
      .catch(function () { return 'error: the brief was NOT sent. Ask the customer to contact the team directly.'; });
  }

  function callbacks(kind, my) {
    return {
      onMessage: function (m) {
        if (my !== seq || !m || !m.message) return;
        if (m.source === 'user') { if (mode === 'voice') addMessage('user', m.message); return; }
        setTyping(false);
        // The spoken greeting repeats the one already shown in the window.
        if (kind === 'voice' && log.length === 1 && log[0].role === 'agent' && m.message.trim() === log[0].text.trim()) return;
        addMessage('agent', m.message);
      },
      onModeChange: function (m) { if (my === seq && mode === 'voice') setStatus(m && m.mode === 'speaking' ? 'speaking' : 'listening'); },
      onError: function () { /* onDisconnect reports the failure to the visitor */ },
      onGuardrailTriggered: function () { if (my === seq) guarded = true; },
      onDisconnect: function (d) {
        if (my !== seq || starting) return;
        if (d && /guardrail/i.test(String(d.message || '') + String(d.closeReason || ''))) guarded = true;
        var wasVoice = mode === 'voice';
        var waiting = !ui.typing.hidden;
        conv = null; mode = 'idle'; muted = false;
        setTyping(false); setStatus(null); reflect();
        if (userEnded) { userEnded = false; guarded = false; if (wasVoice) addNote(t.callEnded); return; }
        if (guarded) {
          // Keep the refused message out of what is passed to the next session.
          guarded = false;
          for (var i = log.length - 1; i >= 0; i--) { if (log[i].role === 'user') { log[i].skip = true; break; } }
          addNote(t.blocked, true);
          return;
        }
        if (wasVoice) addNote(d && d.reason === 'error' ? t.failed : t.callEnded, !!(d && d.reason === 'error'));
        else if (waiting || (d && d.reason === 'error')) addNote(t.failed, true);
        // A text chat that closed while idle reconnects quietly on the next message.
      }
    };
  }

  function recap(history) {
    return history.filter(function (m) { return !m.skip; }).slice(-14).map(function (m) { return (m.role === 'user' ? 'Customer: ' : 'Assistant: ') + m.text; }).join('\n');
  }

  // pending: true when the visitor's newest message is already in the log and will be sent after connecting.
  function start(kind, pending) {
    if (starting) return starting;
    var history = pending ? log.slice(0, -1) : log.slice();
    var hadChat = history.some(function (m) { return m.role === 'user'; });
    var overrides = { agent: {} };
    if (lang !== 'en') overrides.agent.language = lang;
    if (kind === 'text') { overrides.agent.firstMessage = ''; overrides.conversation = { textOnly: true }; }
    else if (hadChat) overrides.agent.firstMessage = t.resume;
    // A call that opens the conversation speaks the greeting the window already shows.
    else overrides.agent.firstMessage = log.length && log[0].role === 'agent' ? log[0].text : greetingNow();

    var my = ++seq;
    userEnded = false; guarded = false;
    var options = callbacks(kind, my);
    options.agentId = AGENT_ID;
    options.userId = tabId();
    options.overrides = overrides;
    options.clientTools = { send_brief_to_team: sendBrief };
    if (kind === 'text') { options.textOnly = true; options.connectionType = 'websocket'; }
    else { options.textOnly = false; options.connectionType = 'webrtc'; }

    setStatus('connecting');
    starting = loadSdk().then(function (lib) { return lib.Conversation.startSession(options); }).then(function (c) {
      if (my !== seq) { try { c.endSession(); } catch (e) { /* replaced */ } throw new Error('replaced'); }
      conv = c; mode = kind; starting = null;
      setStatus(kind === 'voice' ? 'listening' : null);
      if (kind === 'voice') addNote(t.callStarted);
      // Tell the assistant what is already on screen: the greeting, and any earlier chat in this window.
      if (history.length && (kind === 'text' || hadChat)) {
        try {
          c.sendContextualUpdate((kind === 'voice' ? 'The customer was chatting by text in this window and has now switched to voice. ' : '') +
            'Conversation so far in this window (do not repeat it):\n' + recap(history));
        } catch (e) { /* optional */ }
      }
      reflect();
      return c;
    }).catch(function (err) {
      if (my !== seq) throw err;
      starting = null; conv = null; mode = 'idle';
      setTyping(false); setStatus(null); reflect();
      var denied = err && (err.name === 'NotAllowedError' || err.name === 'NotFoundError' || /permission|denied|microphone|device/i.test(String(err.message || '')));
      addNote(kind === 'voice' && denied ? t.mic : t.failed, !(kind === 'voice' && denied));
      throw err;
    });
    reflect();
    return starting;
  }

  function stop() {
    if (!conv) return Promise.resolve();
    userEnded = true;
    var c = conv;
    return Promise.resolve(c.endSession()).catch(function () { /* already closed */ });
  }

  function sendText(text) {
    text = String(text || '').trim().slice(0, 1500);
    if (!text) return;
    addMessage('user', text);
    setTyping(true);
    var ready = conv ? Promise.resolve(conv) : (starting || start('text', true));
    ready.then(function (c) { c.sendUserMessage(text); }).catch(function () { /* start() already told the visitor */ });
  }

  function startVoice() {
    if (mode === 'voice' || starting) return;
    var before = mode === 'text' ? stop() : Promise.resolve();
    before.then(function () { return start('voice'); }).catch(function () { /* reported in the window */ });
  }

  function endVoice() { if (mode === 'voice') stop(); }

  function setLang(code) {
    if (!TEXT[code] || code === lang) return;
    lang = code; t = TEXT[code]; store.set('s4s-assistant-lang', code);
    var fresh = !log.some(function (m) { return m.role === 'user'; });
    stop().then(function () {
      if (fresh) { log = []; build(true); } else { relabel(); }
    });
  }

  function relabel() {
    ui.title.textContent = t.title; ui.sub.textContent = t.sub;
    ui.input.setAttribute('placeholder', t.placeholder); ui.input.setAttribute('aria-label', t.placeholder);
    ui.send.setAttribute('aria-label', t.send); ui.close.setAttribute('aria-label', t.close);
    ui.talkLabel.textContent = t.talk; ui.endLabel.textContent = t.end;
    ui.lang.setAttribute('aria-label', t.language);
    ui.noticeText.textContent = t.notice + ' '; ui.noticeLink.textContent = t.privacy;
    ui.typing.setAttribute('aria-label', t.typing);
    ui.panel.setAttribute('aria-label', t.title);
    ui.panel.setAttribute('lang', lang);
    reflect();
  }

  function build(rebuild) {
    if (ui && !rebuild) return;
    if (ui) ui.panel.remove();
    ui = {};
    ui.title = h('strong', { 'class': 'ai-title' });
    ui.sub = h('span', { 'class': 'ai-sub' });
    ui.lang = h('select', { 'class': 'ai-lang', on: { change: function () { setLang(ui.lang.value); } } },
      Object.keys(TEXT).map(function (c) { return h('option', { value: c, text: TEXT[c].name, selected: c === lang }); }));
    ui.close = h('button', { type: 'button', 'class': 'ai-icon', on: { click: closePanel } }, [icon(ICON.close)]);
    var head = h('div', { 'class': 'ai-head' }, [h('span', { 'class': 'ai-orb', 'aria-hidden': 'true' }),
      h('div', { 'class': 'ai-who' }, [ui.title, ui.sub]), ui.lang, ui.close]);

    ui.noticeText = document.createTextNode('');
    ui.noticeLink = h('a', { href: '/privacy.html#assistant', target: '_blank', rel: 'noopener' });
    var notice = h('p', { 'class': 'ai-notice' }, [ui.noticeText, ui.noticeLink]);
    ui.typing = h('div', { 'class': 'ai-msg ai-agent ai-typing', role: 'status', hidden: true }, [h('i'), h('i'), h('i')]);
    ui.chips = h('div', { 'class': 'ai-chips' }, t.chips.map(function (c) {
      return h('button', { type: 'button', text: c[0], on: { click: function () { sendText(c[1]); ui.input.focus(); } } });
    }));
    ui.list = h('div', { 'class': 'ai-list', role: 'log', 'aria-live': 'polite' }, [notice, ui.typing, ui.chips]);

    ui.status = h('span', { 'class': 'ai-status', role: 'status', hidden: true });
    ui.talkLabel = h('span');
    ui.talk = h('button', { type: 'button', 'class': 'ai-talk', on: { click: startVoice } }, [icon(ICON.mic), ui.talkLabel]);
    ui.mute = h('button', { type: 'button', 'class': 'ai-icon ai-mute', hidden: true, on: { click: function () {
      if (!conv || mode !== 'voice') return;
      muted = !muted;
      try { conv.setMicMuted(muted); } catch (e) { muted = !muted; }
      reflect();
    } } });
    ui.endLabel = h('span');
    ui.end = h('button', { type: 'button', 'class': 'ai-end', hidden: true, on: { click: endVoice } }, [icon(ICON.phoneOff), ui.endLabel]);
    var bar = h('div', { 'class': 'ai-bar' }, [ui.talk, ui.mute, ui.end, ui.status]);

    ui.input = h('textarea', { 'class': 'ai-input', rows: '1', maxlength: '1500', enterkeyhint: 'send' });
    ui.send = h('button', { type: 'submit', 'class': 'ai-send' }, [icon(ICON.send)]);
    var form = h('form', { 'class': 'ai-form', on: { submit: function (e) {
      e.preventDefault();
      var v = ui.input.value; ui.input.value = ''; ui.input.style.height = '';
      sendText(v); ui.input.focus();
    } } }, [ui.input, ui.send]);
    ui.input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : ui.send.click(); }
    });
    ui.input.addEventListener('input', function () {
      ui.input.style.height = ''; ui.input.style.height = Math.min(ui.input.scrollHeight, 112) + 'px';
      if (conv) { try { conv.sendUserActivity(); } catch (e) { /* not connected */ } }
    });

    ui.panel = h('section', { 'class': 'ai-panel', role: 'dialog', 'aria-modal': 'false', hidden: true }, [head, ui.list, bar, form]);
    ui.panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePanel(); });
    document.body.appendChild(ui.panel);
    relabel();
    addMessage('agent', greetingNow());
    ui.chips.hidden = false;
    if (rebuild) { ui.panel.hidden = false; ui.input.focus(); }
  }

  // On phones the window is full screen; keep it inside the visible area when the keyboard opens.
  function fit() {
    if (!ui || ui.panel.hidden) return;
    var vv = window.visualViewport;
    if (vv && window.matchMedia('(max-width: 600px)').matches) {
      ui.panel.style.height = vv.height + 'px';
      ui.panel.style.top = vv.offsetTop + 'px';
    } else {
      ui.panel.style.height = ''; ui.panel.style.top = '';
    }
    scrollDown();
  }
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', fit);
    window.visualViewport.addEventListener('scroll', fit);
  }

  function openPanel(focusTalk) {
    lastFocus = document.activeElement;
    build(false);
    ui.panel.hidden = false;
    document.documentElement.classList.add('ai-open');
    loadSdk().catch(function () { /* reported when the visitor sends a message */ });
    fit();
    (focusTalk === 'voice' ? ui.talk : ui.input).focus();
  }

  function closePanel() {
    if (!ui) return;
    ui.panel.hidden = true;
    document.documentElement.classList.remove('ai-open');
    if (mode === 'voice') stop();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-assistant-open]') : null;
    if (!b) return;
    e.preventDefault();
    openPanel(b.getAttribute('data-assistant-open'));
  });
  window.addEventListener('pagehide', function () { if (conv) { try { conv.endSession(); } catch (e) { /* closing */ } } });

  var triggers = document.querySelectorAll('[data-assistant-open]');
  for (var i = 0; i < triggers.length; i++) triggers[i].hidden = false;
  document.documentElement.classList.add('has-ai');

  window.S4SAssistant = { open: openPanel, close: closePanel };
})();
