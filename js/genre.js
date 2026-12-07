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

    document.addEventListener('submit', function (e) {
      if (e.target !== f) return;
      if (sel.value === 'Homme') {
        e.preventDefault(); e.stopImmediatePropagation();
        envoyer(new FormData(f));
        f.reset();
        popup(t);
      } else if (!sel.value) {
        e.preventDefault(); e.stopImmediatePropagation();
        sel.focus(); sel.reportValidity && sel.reportValidity();
      }
    }, true);

    var wa = window.alerteWA;
    window.alerteWA = function (data) { envoyer(data); if (wa) wa(data); };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
