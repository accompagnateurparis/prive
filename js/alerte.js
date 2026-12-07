/* Alerte WhatsApp à chaque demande de réservation (CallMeBot, gratuit, usage personnel).
   Renseigner WA_PHONE (format +33612345678) et WA_KEY pour l'activer. Vide = désactivé. */
(function(){
  var WA_PHONE = '+33780993039';
  var WA_KEY = '8220557';
  window.alerteWA = function(data){
    try{
      if(!WA_PHONE || !WA_KEY) return;
      var host = location.hostname.replace(/^www\./,'');
      var site = /metz/.test(host+location.pathname) ? 'Metz' : /nancy/.test(host+location.pathname) ? 'Nancy' : 'Paris';
      var prive = /gentlemansurmesure/.test(host) ? ' (site privé)' : '';
      var g = function(k){ return (data.get(k)||'').toString().slice(0,60); };
      var txt = '🔔 Nouvelle demande – ' + site + prive +
        '\nPrénom : ' + g('prenom') +
        '\nActivité : ' + (g('activite_autre') || g('activite')) +
        '\nDate : ' + g('date') + ' ' + g('heure') +
        '\nUrgence : ' + (g('urgence') || '?') + '\nBesoin : ' + (g('besoin') || '?') + '\nAccompagnateur : ' + (g('accompagnateur') || 'au choix') +
        '\nDétails complets dans la boîte mail.';
      var u = 'https://api.callmebot.com/whatsapp.php?phone=' + encodeURIComponent(WA_PHONE) + '&text=' + encodeURIComponent(txt) + '&apikey=' + encodeURIComponent(WA_KEY);
      var img = new Image(); img.src = u;
    }catch(e){}
  };
})();
