/* Question « Vous êtes : une femme / un homme », pop-up pour les hommes, et copie de chaque demande dans le back-office. */
(function () {
  var BACK_URL = 'https://script.google.com/macros/s/AKfycbzrt763-4VunmhBk-OIJdeJzwcrYzuQJxhcLe_0B9Q3do2lNJiO1aGvlp5RxpVmnyfv/exec';

  var T = {
    fr: ['Vous êtes *', 'Choisir…', 'Une femme', 'Un homme', 'Merci beaucoup pour votre message !', 'Nous sommes sincèrement désolés : nos accompagnateurs accompagnent uniquement les femmes. Votre démarche nous touche, et nous espérons de tout cœur que vous trouverez la compagnie que vous cherchez, un ami, une sortie, une belle rencontre. Prenez bien soin de vous !', 'Fermer'],
    en: ['You are *', 'Choose…', 'A woman', 'A man', 'Thank you so much for your message!', 'We are truly sorry: our gentlemen only accompany women. We really appreciate you reaching out, and we sincerely hope you find the company you are looking for, a friend, an outing, a lovely encounter. Take good care of yourself!', 'Close'],
    de: ['Sie sind *', 'Bitte wählen…', 'eine Frau', 'ein Mann', 'Vielen Dank für Ihre Nachricht!', 'Es tut uns aufrichtig leid: Unsere Begleiter begleiten ausschließlich Frauen. Wir freuen uns sehr über Ihr Interesse und hoffen von Herzen, dass Sie die Gesellschaft finden, die Sie suchen, einen Freund, einen Ausflug, eine schöne Begegnung. Passen Sie gut auf sich auf!', 'Schließen'],
    es: ['Usted es *', 'Elegir…', 'una mujer', 'un hombre', '¡Muchas gracias por su mensaje!', 'Lo sentimos de verdad: nuestros acompañantes solo acompañan a mujeres. Agradecemos mucho su interés y esperamos de corazón que encuentre la compañía que busca, un amigo, una salida, un bonito encuentro. ¡Cuídese mucho!', 'Cerrar'],
    it: ['Lei è *', 'Scegli…', 'una donna', 'un uomo', 'Grazie mille per il suo messaggio!', 'Ci dispiace sinceramente: i nostri accompagnatori accompagnano solo donne. Apprezziamo molto il suo interesse e speriamo di cuore che trovi la compagnia che cerca, un amico, un’uscita, un bell’incontro. Si prenda cura di sé!', 'Chiudi'],
    pt: ['Você é *', 'Escolher…', 'uma mulher', 'um homem', 'Muito obrigado pela sua mensagem!', 'Lamentamos sinceramente: os nossos acompanhantes acompanham apenas mulheres. Agradecemos muito o seu interesse e esperamos de coração que encontre a companhia que procura, um amigo, um passeio, um belo encontro. Cuide-se bem!', 'Fechar'],
    ru: ['Вы *', 'Выберите…', 'женщина', 'мужчина', 'Большое спасибо за ваше сообщение!', 'Нам искренне жаль: наши сопровождающие работают только с женщинами. Мы очень ценим ваше обращение и от всей души надеемся, что вы найдёте компанию, которую ищете, друга, прогулку, приятное знакомство. Берегите себя!', 'Закрыть'],
    uk: ['Ви *', 'Оберіть…', 'жінка', 'чоловік', 'Щиро дякуємо за ваше повідомлення!', 'Нам дуже прикро: наші супровідники супроводжують лише жінок. Ми цінуємо ваше звернення і від щирого серця бажаємо вам знайти компанію, яку ви шукаєте, друга, прогулянку, приємне знайомство. Бережіть себе!', 'Закрити'],
    sv: ['Du är *', 'Välj…', 'en kvinna', 'en man', 'Tack så mycket för ditt meddelande!', 'Vi beklagar verkligen: våra sällskap följer endast kvinnor. Vi uppskattar att du hörde av dig och hoppas innerligt att du hittar det sällskap du söker, en vän, en utflykt, ett fint möte. Ta väl hand om dig!', 'Stäng'],
    no: ['Du er *', 'Velg…', 'en kvinne', 'en mann', 'Tusen takk for meldingen din!', 'Vi beklager oppriktig: våre ledsagere følger kun kvinner. Vi setter stor pris på at du tok kontakt, og håper av hele vårt hjerte at du finner selskapet du søker, en venn, en tur, et fint møte. Ta godt vare på deg selv!', 'Lukk'],
    da: ['Du er *', 'Vælg…', 'en kvinde', 'en mand', 'Mange tak for din besked!', 'Vi beklager oprigtigt: vores ledsagere ledsager kun kvinder. Vi sætter stor pris på, at du skrev, og håber af hjertet, at du finder det selskab, du søger, en ven, en udflugt, et dejligt møde. Pas godt på dig selv!', 'Luk'],
    fi: ['Olet *', 'Valitse…', 'nainen', 'mies', 'Kiitos paljon viestistäsi!', 'Olemme todella pahoillamme: seuralaisemme seuraavat vain naisia. Arvostamme yhteydenottoasi ja toivomme sydämestämme, että löydät etsimäsi seuran, ystävän, retken, mukavan kohtaamisen. Pidä itsestäsi hyvää huolta!', 'Sulje'],
    is: ['Þú ert *', 'Veldu…', 'kona', 'karl', 'Kærar þakkir fyrir skilaboðin!', 'Okkur þykir það mjög leitt: fylgdarmenn okkar fylgja eingöngu konum. Við kunnum vel að meta að þú hafðir samband og vonum innilega að þú finnir þann félagsskap sem þú leitar að, vin, útivist, ánægjulegan fund. Farðu vel með þig!', 'Loka'],
    ar: ['أنت *', 'اختر…', 'امرأة', 'رجل', 'شكرًا جزيلًا على رسالتك!', 'نأسف حقًا: مرافقونا يرافقون النساء فقط. نقدّر تواصلك كثيرًا ونتمنى من كل قلوبنا أن تجد الرفقة التي تبحث عنها، صديقًا أو نزهة أو لقاءً جميلًا. اعتنِ بنفسك جيدًا!', 'إغلاق'],
    he: ['את/ה *', 'בחר/י…', 'אישה', 'גבר', 'תודה רבה על ההודעה!', 'אנחנו מצטערים מאוד: המלווים שלנו מלווים נשים בלבד. אנחנו מעריכים מאוד את הפנייה ומקווים מכל הלב שתמצא את החברה שאתה מחפש, חבר, יציאה, מפגש נעים. שמור על עצמך!', 'סגירה'],
    hi: ['आप हैं *', 'चुनें…', 'महिला', 'पुरुष', 'आपके संदेश के लिए बहुत धन्यवाद!', 'हमें सचमुच खेद है: हमारे साथी केवल महिलाओं के साथ जाते हैं। आपके संपर्क करने की हम बहुत सराहना करते हैं और दिल से आशा करते हैं कि आपको वह साथ मिले जिसकी आप तलाश में हैं, एक दोस्त, एक सैर, एक सुंदर मुलाक़ात। अपना ख़याल रखें!', 'बंद करें'],
    zh: ['您是 *', '请选择…', '女士', '男士', '非常感谢您的留言！', '非常抱歉：我们的陪同绅士只陪伴女士。我们非常感谢您的来信，衷心希望您能找到您想要的陪伴，一位朋友、一次出行、一次美好的相遇。请多保重！', '关闭'],
    ja: ['あなたは *', '選択…', '女性', '男性', 'メッセージを本当にありがとうございます！', '大変申し訳ございません。私たちの同伴者は女性のみをご案内しております。ご連絡いただけたことに心より感謝し、あなたが求める出会い、友人やお出かけ、素敵なひとときが見つかることを心から願っています。どうぞお体を大切に！', '閉じる'],
    ko: ['귀하는 *', '선택…', '여성', '남성', '메시지를 보내 주셔서 정말 감사합니다!', '진심으로 죄송합니다. 저희 동행자는 여성만 동행합니다. 연락해 주셔서 정말 감사드리며, 찾고 계신 동행, 친구, 나들이, 멋진 만남을 꼭 찾으시길 진심으로 바랍니다. 늘 건강하세요!', '닫기']
  };

  var Q = {"fr": ["Degré d'urgence *", "Très urgent (aujourd'hui ou demain)", "Moyennement urgent (dans 2 à 4 jours)", "Pas urgent (dans 5 jours ou plus)", "Votre besoin *", "Un simple besoin ponctuel, pour une activité", "Je souffre de solitude"], "en": ["How urgent is it? *", "Very urgent (today or tomorrow)", "Fairly urgent (in 2 to 4 days)", "Not urgent (in 5 days or more)", "Your need *", "A one-off need, for an activity", "I suffer from loneliness"], "de": ["Dringlichkeit *", "Sehr dringend (heute oder morgen)", "Mittel (in 2 bis 4 Tagen)", "Nicht dringend (in 5 Tagen oder später)", "Ihr Anliegen *", "Ein einmaliger Wunsch, für eine Aktivität", "Ich leide unter Einsamkeit"], "es": ["Grado de urgencia *", "Muy urgente (hoy o mañana)", "Moderadamente urgente (en 2 a 4 días)", "No urgente (en 5 días o más)", "Su necesidad *", "Una necesidad puntual, para una actividad", "Sufro de soledad"], "it": ["Grado di urgenza *", "Molto urgente (oggi o domani)", "Abbastanza urgente (tra 2 e 4 giorni)", "Non urgente (tra 5 giorni o più)", "La sua esigenza *", "Un’esigenza occasionale, per un’attività", "Soffro di solitudine"], "pt": ["Grau de urgência *", "Muito urgente (hoje ou amanhã)", "Moderadamente urgente (em 2 a 4 dias)", "Não urgente (em 5 dias ou mais)", "A sua necessidade *", "Uma necessidade pontual, para uma atividade", "Sofro de solidão"], "ru": ["Срочность *", "Очень срочно (сегодня или завтра)", "Средне (через 2–4 дня)", "Не срочно (через 5 дней и более)", "Ваша потребность *", "Разовая потребность, для занятия", "Я страдаю от одиночества"], "uk": ["Терміновість *", "Дуже терміново (сьогодні або завтра)", "Середньо (через 2–4 дні)", "Не терміново (через 5 днів і більше)", "Ваша потреба *", "Разова потреба, для заходу", "Я страждаю від самотності"], "sv": ["Hur brådskande? *", "Mycket brådskande (i dag eller i morgon)", "Ganska brådskande (om 2–4 dagar)", "Inte brådskande (om 5 dagar eller mer)", "Ditt behov *", "Ett enstaka behov, för en aktivitet", "Jag lider av ensamhet"], "no": ["Hvor haster det? *", "Haster veldig (i dag eller i morgen)", "Haster litt (om 2–4 dager)", "Haster ikke (om 5 dager eller mer)", "Ditt behov *", "Et enkeltstående behov, for en aktivitet", "Jeg lider av ensomhet"], "da": ["Hvor hurtigt? *", "Meget hurtigt (i dag eller i morgen)", "Middel (om 2–4 dage)", "Ikke travlt (om 5 dage eller mere)", "Dit behov *", "Et enkeltstående behov, til en aktivitet", "Jeg lider af ensomhed"], "fi": ["Kiireellisyys *", "Erittäin kiireellinen (tänään tai huomenna)", "Melko kiireellinen (2–4 päivän päästä)", "Ei kiireellinen (5 päivän tai yli päästä)", "Tarpeesi *", "Kertaluonteinen tarve, aktiviteettiin", "Kärsin yksinäisyydestä"], "is": ["Hversu brýnt? *", "Mjög brýnt (í dag eða á morgun)", "Nokkuð brýnt (eftir 2–4 daga)", "Ekki brýnt (eftir 5 daga eða meira)", "Þín þörf *", "Einstök þörf, fyrir viðburð", "Ég þjáist af einmanaleika"], "ar": ["درجة الاستعجال *", "عاجل جدًا (اليوم أو غدًا)", "عاجل نوعًا ما (خلال 2 إلى 4 أيام)", "غير عاجل (بعد 5 أيام أو أكثر)", "حاجتك *", "حاجة عرضية لنشاط ما", "أعاني من الوحدة"], "he": ["מידת דחיפות *", "דחוף מאוד (היום או מחר)", "דחוף במידה (בעוד 2–4 ימים)", "לא דחוף (בעוד 5 ימים או יותר)", "הצורך שלך *", "צורך חד-פעמי, לפעילות", "אני סובלת מבדידות"], "hi": ["कितना ज़रूरी है? *", "बहुत ज़रूरी (आज या कल)", "मध्यम (2 से 4 दिनों में)", "ज़रूरी नहीं (5 या अधिक दिनों में)", "आपकी ज़रूरत *", "किसी गतिविधि के लिए एक बार की ज़रूरत", "मैं अकेलेपन से पीड़ित हूँ"], "zh": ["紧急程度 *", "非常紧急（今天或明天）", "一般紧急（2至4天内）", "不紧急（5天或以后）", "您的需求 *", "一次性需求，参加某项活动", "我饱受孤独之苦"], "ja": ["緊急度 *", "とても急ぎ（今日または明日）", "やや急ぎ（2〜4日後）", "急ぎではない（5日以上先）", "ご希望の内容 *", "アクティビティのための一度きりの依頼", "孤独に悩んでいます"], "ko": ["긴급도 *", "매우 긴급 (오늘 또는 내일)", "보통 (2~4일 후)", "긴급하지 않음 (5일 이상 후)", "필요 사항 *", "활동을 위한 일회성 요청", "외로움으로 힘들어요"]};

  function langue() {
    var l = (document.documentElement.lang || 'fr').slice(0, 2).toLowerCase();
    if (l === 'nb' || l === 'nn') l = 'no';
    return T[l] ? l : 'en';
  }
  function infosSite() {
    var host = location.hostname.replace(/^www\./, ''), p = location.pathname;
    var ville = /metz/.test(host + p) ? 'Metz' : /nancy/.test(host + p) ? 'Nancy' : 'Paris';
    var prive = /gentlemansurmesure/.test(host);
    return {site: (prive ? 'Privé ' : 'Public ') + ville + ' (' + host + ')', ville_site: ville};
  }
  function envoyer(data) {
    if (!BACK_URL) return;
    try {
      var p = new URLSearchParams(), s = infosSite();
      data.forEach(function (v, k) { if (k !== 'access_key' && typeof v === 'string') p.append(k, v.slice(0, 2000)); });
      p.set('site', s.site); p.set('ville_site', s.ville_site);
      p.set('langue_page', document.documentElement.lang || ''); p.set('page', location.pathname);
      fetch(BACK_URL, {method: 'POST', mode: 'no-cors', body: p, keepalive: true}).catch(function () {});
    } catch (e) {}
  }

  function popup(t) {
    var o = document.createElement('div');
    o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
    o.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(10,12,20,.72);display:flex;align-items:center;justify-content:center;padding:20px';
    var b = document.createElement('div');
    b.style.cssText = 'max-width:460px;width:100%;background:#fffdf8;color:#1d2230;border-radius:14px;padding:28px 26px;box-shadow:0 20px 60px rgba(0,0,0,.35);text-align:center;font-family:inherit;border-top:4px solid #b08d4a';
    var fl = document.createElement('div'); fl.textContent = '⚜'; fl.style.cssText = 'font-size:30px;color:#b08d4a;margin-bottom:6px';
    var h = document.createElement('h3'); h.textContent = t[4]; h.style.cssText = 'margin:0 0 12px;font-size:1.3em;font-family:Georgia,serif';
    var p = document.createElement('p'); p.textContent = t[5]; p.style.cssText = 'margin:0 0 20px;line-height:1.6';
    var c = document.createElement('button'); c.type = 'button'; c.textContent = t[6];
    c.style.cssText = 'background:#1d2230;color:#fff;border:0;border-radius:999px;padding:10px 26px;font:inherit;cursor:pointer';
    function fermer() { o.remove(); document.body.style.overflow = ''; }
    c.addEventListener('click', fermer);
    o.addEventListener('click', function (e) { if (e.target === o) fermer(); });
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { fermer(); document.removeEventListener('keydown', k); } });
    b.append(fl, h, p, c); o.append(b); document.body.append(o); document.body.style.overflow = 'hidden'; c.focus();
  }

  function init() {
    var f = document.getElementById('booking');
    if (!f) return;
    var t = T[langue()];
    var cache = f.querySelector('input[name="sexe"]');
    var wrap = document.createElement('div');
    var lab = document.createElement('label'); lab.htmlFor = 'sexe'; lab.textContent = t[0];
    var sel = document.createElement('select'); sel.id = 'sexe'; sel.name = 'sexe'; sel.required = true;
    sel.append(new Option(t[1], ''), new Option(t[2], 'Femme'), new Option(t[3], 'Homme'));
    wrap.append(lab, sel);
    if (cache) { cache.parentNode.insertBefore(wrap, cache); cache.remove(); }
    else { var first = f.querySelector('#prenom'); (first ? first.closest('div') : f.firstChild).before(wrap); }

    var q = Q[langue()] || Q.en;
    function menu(id, name, label, opts, vals) {
      var d = document.createElement('div');
      var l = document.createElement('label'); l.htmlFor = id; l.textContent = label;
      var s = document.createElement('select'); s.id = id; s.name = name; s.required = true;
      s.append(new Option(t[1], ''));
      opts.forEach(function (o, i) { s.append(new Option(o, vals[i])); });
      d.append(l, s); return d;
    }
    var mUrg = menu('urgence', 'urgence', q[0], [q[1], q[2], q[3]], ['Très urgent (aujourd’hui ou demain)', 'Moyennement urgent (2 à 4 jours)', 'Pas urgent (5 jours ou plus)']);
    var mBes = menu('besoin', 'besoin', q[4], [q[5], q[6]], ['Besoin ponctuel pour une activité', 'Souffre de solitude']);
    var duo = document.createElement('div');
    var refRow = f.querySelector('#prenom'); refRow = refRow && refRow.parentNode.parentNode;
    duo.className = refRow && refRow !== f ? refRow.className : '';
    duo.append(mUrg, mBes);
    var ancre = f.querySelector('#date'); ancre = ancre && ancre.parentNode.parentNode;
    if (ancre && ancre !== f) ancre.before(duo); else f.querySelector('[type=submit]').before(duo);

    document.addEventListener('submit', function (e) {
      if (e.target !== f) return;
      if (sel.value === 'Homme') {
        e.preventDefault(); e.stopImmediatePropagation();
        envoyer(new FormData(f));
        f.reset();
        popup(t);
      } else if (!sel.value || !mUrg.lastChild.value || !mBes.lastChild.value) {
        var vide = !sel.value ? sel : !mUrg.lastChild.value ? mUrg.lastChild : mBes.lastChild;
        e.preventDefault(); e.stopImmediatePropagation();
        vide.focus(); vide.reportValidity && vide.reportValidity();
      }
    }, true);

    var wa = window.alerteWA;
    window.alerteWA = function (data) { envoyer(data); if (wa) wa(data); };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
