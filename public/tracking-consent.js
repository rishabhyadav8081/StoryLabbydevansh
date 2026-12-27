(function(w,d){
  'use strict';
  var key='storylab-marketing-consent-v1', loaded=false, pixelId='2172692469988670', metaLoaded=false;
  w.dataLayer=w.dataLayer||[];
  w.gtag=w.gtag||function(){w.dataLayer.push(arguments);};
  function state(granted){return {ad_storage:granted?'granted':'denied',analytics_storage:granted?'granted':'denied',ad_user_data:granted?'granted':'denied',ad_personalization:granted?'granted':'denied'};}
  w.gtag('consent','default',state(false));
  function read(){try{var value=JSON.parse(localStorage.getItem(key));return value && Date.now()-value.at<180*86400000?value.choice:null;}catch(e){return null;}}
  var choice=read();
  function load(){
    if(loaded)return;
    loaded=true;
    w.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
    var script=d.createElement('script');script.async=true;
    script.src='https://www.googletagmanager.com/gtm.js?id=GTM-MRNGTPNF';
    d.head.appendChild(script);
  }
  function loadMeta(){
    if(metaLoaded)return;
    metaLoaded=true;
    if(!w.fbq){
      var n=w.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments);};
      if(!w._fbq)w._fbq=n;
      n.push=n;n.loaded=true;n.version='2.0';n.queue=[];
      var script=d.createElement('script');script.async=true;
      script.src='https://connect.facebook.net/en_US/fbevents.js';
      d.head.appendChild(script);
    }
    w.fbq('consent','grant');
    w.fbq('init',pixelId);
    w.fbq('trackSingle',pixelId,'PageView');
  }
  w.storylabMeta={track:function(name,eventId){
    if(choice!=='accepted'||!metaLoaded)return false;
    if(name==='Lead')w.fbq('trackSingle',pixelId,name,{}, {eventID:eventId});
    else if(name==='InquiryButtonClick')w.fbq('trackSingleCustom',pixelId,name);
    else return false;
    return true;
  }};
  d.addEventListener('click',function(e){
    var element=e.target;
    if(!element || !element.closest)return;
    if(element.closest('a[href="#contact"], .contact a.whatsapp-contact, .contact-form button[type="submit"], .enquiry-ready a')){
      try{w.storylabMeta.track('InquiryButtonClick');}catch(e){}
    }
  },true);
  function apply(){
    w.gtag('consent','update',state(choice==='accepted'));
    if(typeof w.fbq==='function')w.fbq('consent',choice==='accepted'?'grant':'revoke');
    if(choice==='accepted'){loadMeta();load();}
    w.dataLayer.push({event:'consent_updated',marketing_consent:choice==='accepted'?'granted':'denied'});
  }
  w.storylabConsent={get:function(){return choice;},set:function(next){
    if(next!=='accepted'&&next!=='rejected')return;
    choice=next;
    try{localStorage.setItem(key,JSON.stringify({choice:choice,at:Date.now()}));}catch(e){}
    apply();w.dispatchEvent(new Event('storylab-consent-change'));
    // Reload on withdrawal to unload all previously granted third-party code.
    if(choice==='rejected'&&loaded)w.location.reload();
  }};
  if(choice)apply();
})(window,document);
