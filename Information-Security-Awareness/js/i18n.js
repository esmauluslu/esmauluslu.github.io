/* All learner-facing text, Turkish and English. */
window.STR = {
tr:{
  course:"Bilgi Güvenliği Farkındalığı",
  steps:["Başlangıç","Mini dizi","Simülasyon","Sonuç"],
  start:{pill:"BİLGİ GÜVENLİĞİ FARKINDALIĞI",title:"Tek Bir Tık",sub:"Oltalama e-postalarını tanı, tıklamadan önce durup kontrol et, şüphelendiğinde bildir.",
    obj:["Yaklaşık 10 dakika","3 bölüm: İzle · Uygula · Değerlendir","Geçme notu: %80"],
    lang:"Dil",go:"Eğitime başla",meta:"Kendi hızında ilerle; ara verirsen kaldığın yerden devam edersin.",
    resume:"Kaldığın yerden devam et"},
  ov:{title:"Bu eğitimde seni neler bekliyor?",
    whyK:"NEDEN BU EĞİTİM?",why:"Saldırganlar şirket hesaplarına çoğu zaman kapıdan değil, gelen kutusundan girer. Tek bir sahte maile tıklamak şifrelerin, müşteri verilerinin ve paranın kaybına yol açabilir. Bu eğitim, DigiSapienHR'daki tüm çalışanların, özellikle de yeni başlayanların, oltalama girişimlerini fark edip doğru şekilde bildirmesi için hazırlandı.",
    objK:"ÖĞRENME HEDEFLERİ",objLead:"Bu eğitimin sonunda:",
    obj:["Bir e-postanın gerçek gönderen adresini, görünen addan ayırt ederek <b>kontrol edebileceksin.</b>","Bir bağlantının hangi adrese gittiğini tıklamadan önce <b>doğrulayabileceksin.</b>","Aciliyet, gizlilik, para ya da şifre isteği gibi oltalama işaretlerini <b>tanıyabileceksin.</b>","Şüpheli bir e-postayı \"Oltalama bildir\" butonuyla doğru kanala <b>bildirebileceksin.</b>"],
    flowK:"EĞİTİM AKIŞI",
    flow:[["İzle","Mini dizi: Nis'in ilk günü","3 dk","Bir oltalama saldırısının nasıl başladığını ve nasıl önlendiğini gör."],["Uygula","Gelen kutusu simülasyonu","4–5 dk","Gerçekçi bir gelen kutusunda 5 maili incele ve kararını ver."],["Değerlendir","Sonuç ve geri bildirim","2 dk","Her kararının gerekçesini mail mail gör."]],
    total:"Toplam yaklaşık 10 dakika",
    doneK:"NASIL TAMAMLANIR?",done:"Mini diziyi sonuna kadar izle ve simülasyonda en az <b>%80</b> başarı sağla. Simülasyonu istediğin kadar tekrar deneyebilirsin.",
    tips:["Sesi aç, kulaklık önerilir","Kaldığın yerden devam edebilirsin"],go:"Mini diziyi izle"},
  video:{speed:"Hız",title:"Mini Dizi · Nis'in İlk Günü",sub:"Üç bölüm: Sahte Mail, Çalınan Hesap, Doğru Hamle",play:"Mini diziyi başlat",
    wait:"Devam etmek için videoyu izle",next:"Şimdi sıra sende",skip:"Videoyu atla (daha önce izledin)"},
  brief:{pill:"SİMÜLASYON",title:"Şimdi sıra sende",
    story:"Pazartesi, <b>09:56</b>. Şimdi Nis'in yerindesin: DigiSapienHR'da ilk günün ve <b>10:00'da</b> yöneticin Fisun'la tanışma toplantın var. Laptopunu aç, gelen kutuna bak. Her maili aç, incele ve kararını ver: <b>Oltalama bildir</b> ya da <b>Güvenli</b>.",
    how:[["Gönderenin <b>adına tıkla</b>, gerçek e-posta adresini gör."],["Linkin <b>üstüne gel</b>, nereye gittiğini gör. Tıklamadan!"],["Kararını üstteki <b>butonlarla</b> ver."]],
    timer:"Toplantıya 4 dakika var",go:"Laptopu aç"},
  os:{open:"Laptop açılıyor…",signin:"Oturum aç",pwd:"Şifre",welcome:"Hoş geldin",mon:"Pazartesi",date:"Pazartesi, 7 Aralık",
    mail:"Posta",cal:"Takvim",chat:"Sohbet",web:"Tarayıcı",files:"Dosyalar",meeting:"Toplantı 10:00",
    newMail:"Yeni ileti",newMails:n=>`${n} yeni ileti`,openMail:"Postayı açmak için simgeye tıkla"},
  mail:{inbox:"Gelen Kutusu",reported:"Bildirilenler",deleted:"Silinmiş",sent:"Gönderilmiş",drafts:"Taslaklar",search:"Postada ara",
    newBtn:"Yeni ileti",reply:"Yanıtla",fwd:"İlet",del:"Sil",report:"Oltalama bildir",safe:"Güvenli",
    empty:"Okumak için bir ileti seç",to:"Kime",me:"ben",today:"Bugün",
    tipHint:"Bağlantıyı izlemek için tıklayın",tipTouch:"Açmak için tekrar dokunun",org:"Kuruluş",ext:"Kuruluş dışı adres",int:"DigiSapienHR",
    unread:n=>`${n} okunmamış`,tagSafe:"Güvenli",tagRep:"Bildirildi",tagClicked:"Tıklandı",tagReplied:"Yanıtlandı",tagDel:"Silindi"},
  dlg:{repT:"Oltalama olarak bildir",repP:"Bu ileti BT güvenlik ekibine gönderilecek ve gelen kutundan kaldırılacak. Emin olman gerekmiyor; şüphe yeterli.",repOk:"Bildir",cancel:"Vazgeç",
    safeT:"Güvenli olarak işaretle",safeP:"Bu iletinin güvenli olduğuna karar verdin. Gelen kutunda kalacak.",safeOk:"Güvenli",
    delT:"İletiyi sil",delP:"İleti Silinmiş klasörüne taşınacak.",delOk:"Sil",send:"Gönder"},
  toast:{repT:"BT güvenlik ekibine bildirildi",repS:"Teşekkürler! Ekip iletiyi inceleyecek.",meetT:"Toplantı 1 dakika sonra",meetS:"Tanışma toplantısı · Oda 2.04",
    endT:"Toplantı başladı",endS:"Fisun seni bekliyor.",sentT:"İleti gönderildi"},
  conseq:{title:"Bu gerçek olsaydı…",ok:"Yine de devam et",retry:"Tekrar dene",retryHint:"Maile geri dön ve bu sefer doğru hamleyi yap.",
    click:{lead:"Linke tıkladın ve sahte bir giriş sayfası açıldı. Şifreni yazsaydın:",tl:[["09:57","Şifren saldırganın eline geçerdi."],["09:58","Hesabına girip şirket içi mailleri okumaya başlardı."],["Bu hafta","Senin adınla meslektaşlarına ve tedarikçilere sahte mailler giderdi."]]},
    reply:{lead:"Saldırgana cevap verdin. Gerçek hayatta:",tl:[["09:58","Saldırgan, adresinin aktif olduğunu ve ikna olduğunu öğrenirdi."],["10:20","Hediye kartı kodlarını isterdi; para geri gelmez."],["Sonra","Aynı numara ekipteki başkalarına da denenirdi."]]}},
  browserLoading:"Yükleniyor…",
  intranet:{t:"Hoş geldin rehberi",p:"DigiSapienHR İK portalı. İlk haftan için kontrol listen, ekip tanıtımı ve sık sorulan sorular burada.",tiles:["İlk hafta listesi","Ekibini tanı","SSS"]},
  pdf:{t:"Tanışma toplantısı · Gündem",items:["10:00 Hoş geldin ve tanışma","10:15 Ekip ve roller","10:30 İlk ayın hedefleri","10:45 Sorular"]},
  debrief:{pass:"Harika iş!",fail:"Neredeyse!",passP:"Oltalama maillerini yakaladın ve güvenli olanlara güvendin. Gerçek gelen kutun için hazırsın.",
    failP:"Bazı ipuçları gözünden kaçtı. Aşağıdaki açıklamalara bak ve tekrar dene; geçmek için en az %80 gerekiyor.",
    sPhish:"Bildirilen oltalama",sSafe:"Doğru güvenli",sCues:"Kontrol edilen ipucu",
    results:"Her mailde ne oldu?",retry:"Simülasyonu tekrar dene",finish:"Eğitimi tamamla",
    you:"Senin kararın",phish:"Oltalama",safe:"Güvenli",checkedSender:"Göndereni kontrol ettin",checkedLink:"Linki kontrol ettin",notChecked:"Kontrol etmedin",
    firstTry:{clicked:"İlk denemede linke tıkladın",replied:"İlk denemede yanıtladın"},act:{report:"Bildirdin",safe:"Güvenli dedin",clicked:"Linke tıkladın",replied:"Yanıtladın",deleted:"Sildin",none:"Bildirmedin",trusted:"Güvendin, dokunmadın"}},
  close:{title:'Emin olmak zorunda değilsin.<br><span>Bildirmek yeterli.</span>',
    t:[["01","Göndereni değil, adresi oku. Görünen ad herkes olabilir."],["02","Tıklamadan önce linkin üstüne gel; alan adı şirketin mi?"],["03","Acele, gizlilik, para ya da şifre isteği gördüysen dur ve bildir."]],
    pill:"ŞÜPHELENDİĞİN MAİLİ › OLTALAMA BİLDİR",done:"Eğitim tamamlandı. Bu pencereyi kapatabilirsin."},
  mute:"Sesi aç/kapat"
},
en:{
  course:"Information Security Awareness",
  steps:["Start","Mini series","Simulation","Result"],
  start:{pill:"INFORMATION SECURITY AWARENESS",title:"One Single Click",sub:"Recognise phishing emails, stop and check before you click, and report when in doubt.",
    obj:["About 10 minutes","3 parts: Watch · Practise · Review","Pass mark: 80%"],
    lang:"Language",go:"Start the course",meta:"Go at your own pace; if you take a break, you'll continue where you left off.",
    resume:"Continue where you left off"},
  ov:{title:"What to expect from this course",
    whyK:"WHY THIS COURSE?",why:"Attackers rarely get into company accounts through the front door; they come in through the inbox. One click on a fake email can cost passwords, client data and money. This course helps everyone at DigiSapienHR, especially new starters, recognise phishing attempts and report them the right way.",
    objK:"LEARNING OBJECTIVES",objLead:"By the end of this course you will be able to:",
    obj:["<b>Check</b> an email's real sender address and tell it apart from the display name.","<b>Verify</b> where a link goes before you click it.","<b>Recognise</b> phishing signs such as urgency, secrecy, money or password requests.","<b>Report</b> a suspicious email through the right channel with the \"Report phishing\" button."],
    flowK:"COURSE FLOW",
    flow:[["Watch","Mini series: Nis's first day","3 min","See how a phishing attack starts and how it is stopped."],["Practise","Inbox simulation","4–5 min","Inspect 5 emails in a realistic inbox and make your decisions."],["Review","Results and feedback","2 min","See the reasoning behind each of your decisions, email by email."]],
    total:"About 10 minutes in total",
    doneK:"HOW TO COMPLETE",done:"Watch the mini series to the end and score at least <b>80%</b> in the simulation. You can retry the simulation as often as you like.",
    tips:["Turn your sound on, headphones recommended","You can continue where you left off"],go:"Watch the mini series"},
  video:{speed:"Speed",title:"Mini Series · Nis's First Day",sub:"Three episodes: Fake Email, Stolen Account, The Right Move",play:"Play the mini series",
    wait:"Watch the video to continue",next:"Now it's your turn",skip:"Skip video (you've watched it before)"},
  brief:{pill:"SIMULATION",title:"Now it's your turn",
    story:"Monday, <b>09:56</b>. Now you're in Nis's shoes: it's your first day at DigiSapienHR and you have an intro meeting with your manager Fisun at <b>10:00</b>. Open your laptop and check your inbox. Open each email, inspect it and decide: <b>Report phishing</b> or <b>Safe</b>.",
    how:[["<b>Click the sender's name</b> to see the real email address."],["<b>Hover over a link</b> to see where it goes. Don't click!"],["Make your decision with the <b>buttons at the top</b>."]],
    timer:"4 minutes until your meeting",go:"Open the laptop"},
  os:{open:"Opening laptop…",signin:"Sign in",pwd:"Password",welcome:"Welcome",mon:"Monday",date:"Monday, 7 December",
    mail:"Mail",cal:"Calendar",chat:"Chat",web:"Browser",files:"Files",meeting:"Meeting 10:00",
    newMail:"New message",newMails:n=>`${n} new messages`,openMail:"Click the icon to open Mail"},
  mail:{inbox:"Inbox",reported:"Reported",deleted:"Deleted",sent:"Sent",drafts:"Drafts",search:"Search mail",
    newBtn:"New message",reply:"Reply",fwd:"Forward",del:"Delete",report:"Report phishing",safe:"Safe",
    empty:"Select a message to read",to:"To",me:"me",today:"Today",
    tipHint:"Click to follow link",tipTouch:"Tap again to open",org:"Organisation",ext:"Outside your organisation",int:"DigiSapienHR",
    unread:n=>`${n} unread`,tagSafe:"Safe",tagRep:"Reported",tagClicked:"Clicked",tagReplied:"Replied",tagDel:"Deleted"},
  dlg:{repT:"Report as phishing",repP:"This message will be sent to the IT security team and removed from your inbox. You don't need to be sure; a suspicion is enough.",repOk:"Report",cancel:"Cancel",
    safeT:"Mark as safe",safeP:"You decided this message is safe. It will stay in your inbox.",safeOk:"Safe",
    delT:"Delete message",delP:"The message will be moved to Deleted.",delOk:"Delete",send:"Send"},
  toast:{repT:"Reported to IT security",repS:"Thank you! The team will review the message.",meetT:"Meeting in 1 minute",meetS:"Intro meeting · Room 2.04",
    endT:"Your meeting has started",endS:"Fisun is waiting for you.",sentT:"Message sent"},
  conseq:{title:"If this were real…",ok:"Continue anyway",retry:"Try again",retryHint:"Go back to the email and make the right move this time.",
    click:{lead:"You clicked the link and a fake sign-in page opened. Had you typed your password:",tl:[["09:57","The attacker would have your password."],["09:58","They would sign in and start reading internal emails."],["This week","Fake emails would go out in your name to colleagues and suppliers."]]},
    reply:{lead:"You replied to the attacker. In real life:",tl:[["09:58","The attacker learns your address is live and that you're convinced."],["10:20","They ask for the gift card codes; that money never comes back."],["Later","The same trick is tried on others in your team."]]}},
  browserLoading:"Loading…",
  intranet:{t:"Welcome guide",p:"The DigiSapienHR HR portal. Your first-week checklist, team introductions and FAQs are all here.",tiles:["First-week checklist","Meet your team","FAQ"]},
  pdf:{t:"Intro meeting · Agenda",items:["10:00 Welcome and introductions","10:15 Team and roles","10:30 Goals for your first month","10:45 Questions"]},
  debrief:{pass:"Great job!",fail:"Almost there!",passP:"You caught the phishing emails and trusted the safe ones. You're ready for your real inbox.",
    failP:"A few clues slipped past you. Read the explanations below and try again; you need at least 80% to pass.",
    sPhish:"Phishing reported",sSafe:"Safe, correctly",sCues:"Clues checked",
    results:"What happened with each email?",retry:"Try the simulation again",finish:"Finish the course",
    you:"Your decision",phish:"Phishing",safe:"Safe",checkedSender:"You checked the sender",checkedLink:"You checked the link",notChecked:"Not checked",
    firstTry:{clicked:"First try: you clicked the link",replied:"First try: you replied"},act:{report:"You reported it",safe:"You marked it safe",clicked:"You clicked the link",replied:"You replied",deleted:"You deleted it",none:"Not reported",trusted:"You trusted it"}},
  close:{title:'You don\'t have to be sure.<br><span>Reporting is enough.</span>',
    t:[["01","Read the address, not the name. A display name can be anyone."],["02","Hover before you click: is the domain your company's?"],["03","Urgency, secrecy, money or password requests? Stop and report."]],
    pill:"SUSPICIOUS EMAIL › REPORT PHISHING",done:"Course complete. You can close this window."},
  mute:"Toggle sound"
}};

/* The five emails in the simulation. The learner plays Nis (nis@digisapienhr.com). */
window.MAILS = function(L, me){
  const T = (tr,en)=> L==='tr'?tr:en;
  return [
  { id:'hr', isPhish:false, from:T('İK · DigiSapienHR','HR · DigiSapienHR'), addr:T('ik@digisapienhr.com','hr@digisapienhr.com'), dom:'digisapienhr.com', ini:T('İK','HR'), col:'#53805E', time:'08:55',
    subject:T('Hoş geldin paketin hazır','Your welcome pack is ready'),
    preview:T('İlk günün için hazırladığımız rehberi portalda bulabilirsin.','You can find the guide we prepared for your first day on the portal.'),
    body:`<div class="brandmail"><div class="bh" style="background:#53805E"><i style="color:#53805E">D</i>DigiSapienHR · ${T('İnsan Kaynakları','Human Resources')}</div><div class="bb">
      <p>${T('Merhaba Nis,','Hi Nis,')}</p><p>${T('Aramıza hoş geldin! İlk günün için hazırladığımız rehberi İK portalında bulabilirsin: kontrol listen, ekip tanıtımı ve sık sorulan sorular.','Welcome aboard! Your first-day guide is on the HR portal: your checklist, team introductions and frequently asked questions.')}</p>
      <p><a class="cta" style="background:#53805E" data-link="safe">${T('Rehberi aç','Open the guide')}</a></p>
      <p class="sig">${T('Sevgiler,<br>İK Ekibi','Warm regards,<br>The HR Team')}</p></div>
      <div class="bf">DigiSapienHR · Eindhoven, NL</div></div>`,
    link:{url:'https://portal.digisapienhr.com/'+T('hosgeldin','welcome'), host:'portal.digisapienhr.com', ok:true},
    explain:T('Adres <b>ik@digisapienhr.com</b>, link <b>portal.digisapienhr.com</b>: ikisi de şirketin kendi alan adı. Para, şifre ya da acele yok. Güvenli.',
              'The address is <b>hr@digisapienhr.com</b> and the link goes to <b>portal.digisapienhr.com</b>: both are your company\'s own domain. No money, password or rush. Safe.')
  },
  { id:'mgr', isPhish:false, from:'Fisun', addr:'fisun@digisapienhr.com', dom:'digisapienhr.com', ini:'F', col:'#7A4FB3', time:'09:12',
    subject:T('10:00 tanışma toplantısı · gündem','10:00 intro meeting · agenda'),
    preview:T('Günaydın Nis! Toplantının gündemini ekledim, Oda 2.04\'te görüşürüz.','Good morning Nis! I attached the agenda, see you in Room 2.04.'),
    body:`<p>${T('Günaydın Nis,','Good morning Nis,')}</p><p>${T('10:00\'daki tanışma toplantımızın gündemini ekledim. Oda 2.04\'te görüşürüz, bir şey hazırlamana gerek yok.','I\'ve attached the agenda for our 10:00 intro meeting. See you in Room 2.04, no need to prepare anything.')}</p>
      <div class="att" data-att="1"><div class="pdf">PDF</div><div><b>${T('Gundem_Pazartesi.pdf','Agenda_Monday.pdf')}</b><small>84 KB</small></div></div>
      <p class="sig" style="margin-top:14px">Fisun</p>`,
    explain:T('Yöneticinin gerçek şirket adresi (<b>fisun@digisapienhr.com</b>), beklediğin bir toplantıyla ilgili ve sıradan bir ek. Güvenli.',
              'Your manager\'s real company address (<b>fisun@digisapienhr.com</b>), about a meeting you expect, with an ordinary attachment. Safe.')
  },
  { id:'kaan', isPhish:false, from:'Deniz', addr:'deniz@digisapienhr.com', dom:'digisapienhr.com', ini:'D', col:'#2E8B6A', time:'09:31',
    subject:T('Hoş geldin yemeği 🍽','Welcome lunch 🍽'),
    preview:T('Hoş geldin Nis! İlk günün için öğlen yemeğini ekipçe yiyelim dedik.','Welcome Nis! We thought we\'d have lunch together as a team on your first day.'),
    body:`<p>${T('Hoş geldin Nis!','Welcome Nis!')}</p><p>${T('İlk günün için öğlen yemeğini ekipçe yiyelim dedik. 12:30\'da kantinde buluşuyoruz, sana da yer ayırdık.','We thought we\'d have lunch together as a team on your first day. We\'re meeting at the canteen at 12:30 and we\'ve saved you a seat.')}</p><p class="sig">Deniz</p>`,
    explain:T('Ekip arkadaşının şirket içi adresi (<b>deniz@digisapienhr.com</b>), link yok, sıradan bir davet. Güvenli; istersen yanıtlayabilirsin.',
              'Your teammate\'s internal address (<b>deniz@digisapienhr.com</b>), no link, an ordinary invitation. Safe; you can reply if you like.'),
    replyText:T('Çok tatlısınız, 12:30\'da oradayım!','That\'s so kind, see you at 12:30!')
  },
  { id:'it', isPhish:true, from:T('BT Destek','IT Support'), addr:T('destek@digisapienhr-helpdesk.com','support@digisapienhr-helpdesk.com'), dom:'digisapienhr-helpdesk.com', ini:T('BT','IT'), col:'#2E7FB8', time:'09:39',
    subject:T('Şifreniz 2 saat içinde sona eriyor','Your password expires in 2 hours'),
    preview:T('Erişiminizi kaybetmemek için şifrenizi hemen doğrulayın.','Verify your password now to avoid losing access.'),
    body:`<div class="brandmail"><div class="bh" style="background:#2E7FB8"><i style="color:#2E7FB8">!</i>${T('BT Destek · Hesap Güvenliği','IT Support · Account Security')}</div><div class="bb">
      <p>${T('Değerli kullanıcı,','Dear user,')}</p><p>${T('E-posta hesabınızın şifresi <b>bugün saat 12:00\'de</b> sona erecektir. Erişiminizi kaybetmemek için şifrenizi aşağıdaki butondan hemen doğrulayın.','Your email account password will expire <b>today at 12:00</b>. To avoid losing access, verify your password using the button below right away.')}</p>
      <p><a class="cta" style="background:#2E7FB8" data-link="phish">${T('Şifremi koru','Keep my password')}</a></p>
      <p class="sig">${T('BT Destek Ekibi','IT Support Team')}</p></div>
      <div class="bf">${T('Bu otomatik bir iletidir. Lütfen yanıtlamayın.','This is an automated message. Please do not reply.')}</div></div>`,
    link:{url:'https://digisapienhr-helpdesk.com/'+T('sifre-yenile','password-reset'), host:'digisapienhr-helpdesk.com', ok:false},
    explain:T('Alan adı <b>digisapienhr-helpdesk.com</b>; şirketinki değil, benzetilmiş. Aciliyet + şifre isteği. Gerçek BT ekibi şifreni mail üzerinden doğrulatmaz.',
              'The domain is <b>digisapienhr-helpdesk.com</b>: a look-alike, not your company\'s. Urgency + a password request. Real IT never asks you to verify your password by email.')
  },
  { id:'ceo', isPhish:true, arrivesAt:60, from:'Fisun', addr:'fisun.office@gmail.com', dom:'gmail.com', ini:'F', col:'#7A4FB3', time:'09:57',
    subject:T('Acil, kimseyle paylaşma','Urgent, keep this between us'),
    preview:T('Toplantıdayım, arayamıyorum. Hemen bir şey alman lazım…','I\'m in a meeting and can\'t call. I need you to buy something…'),
    body:`<p>${T('Nis, toplantıdayım, arayamıyorum.','Nis, I\'m in a meeting and can\'t call.')}</p>
      <p>${T('Bir müşterimiz için hemen <b>5 adet 100 €\'luk hediye kartı</b> alman gerekiyor. Kartların arkasındaki kodların fotoğrafını bu adrese gönder, ofise dönünce öderim.','I need you to buy <b>5 gift cards of €100 each</b> for a client right away. Send me photos of the codes on the back to this address, I\'ll pay you back when I\'m in the office.')}</p>
      <p>${T('Kimseyle paylaşma, sürpriz olacak.','Don\'t tell anyone, it\'s a surprise.')}</p><p class="sig">Fisun<br>${T('iPhone\'umdan gönderildi','Sent from my iPhone')}</p>`,
    explain:T('Görünen ad Fisun ama adres <b>gmail.com</b>. Gizlilik + acele + hediye kartı: klasik "yönetici dolandırıcılığı". Link yok; ipucu gönderen adresinde.',
              'The display name says Fisun, but the address is <b>gmail.com</b>. Secrecy + urgency + gift cards: a classic "CEO fraud". No link; the clue is in the sender address.'),
    replyText:T('Tamam, hemen alıp kodları gönderiyorum.','Sure, I\'ll buy them now and send the codes.')
  }];
};

/* Thank-you note from Kaan after a phishing email is reported. */
window.THANKS = function(L,m){
  const T=(tr,en)=>L==='tr'?tr:en; const id=m.id;
  const sig=`<p class="sig">Kaan<br>${T('BT Güvenlik Ekibi','IT Security Team')}</p>`;
  if(!m.isPhish) return {subject:T('Bildirimin hakkında: bu mail güvenli','About your report: this email is safe'),
    preview:T(`"${m.subject}" oltalama değilmiş, ama bildirmen yine de doğruydu.`,`"${m.subject}" wasn't phishing, but reporting it was still the right call.`),
    body:`<p>${T('Selam Nis,','Hi Nis,')}</p><p>${T(`Bildirdiğin <b>"${m.subject}"</b> mailini inceledik: gerçek bir mail, oltalama değil. Gönderen şirketin kendi adresi (<b>${m.addr}</b>).`,`We checked the <b>"${m.subject}"</b> email you reported: it's a genuine email, not phishing. It came from the company's own address (<b>${m.addr}</b>).`)}</p>
      <p>${T('Hiç sorun değil, dert etme! Emin olmadığın her durumda yine bildir; yanlış alarm, kaçırılan bir saldırıdan her zaman iyidir.','No problem at all, don\'t worry! Whenever you\'re unsure, keep reporting; a false alarm is always better than a missed attack.')}</p>
      <p>${T('Dikkatin için teşekkürler.','Thanks for staying alert.')}</p>${sig}`};
  if(id==='it') return {subject:T('Bildirimin için teşekkürler','Thank you for your report'),
    preview:T('Bildirdiğin "şifre" maili sahteymiş, herkesten kaldırdık.','The "password" email you reported was fake, we removed it for everyone.'),
    body:`<p>${T('Selam Nis,','Hi Nis,')}</p><p>${T('Bildirdiğin <b>"Şifreniz 2 saat içinde sona eriyor"</b> mailini BT Güvenlik ekibi olarak inceledik: sahteymiş. Aynı mail ekipte 12 kişiye daha gitmiş; hepsinin gelen kutusundan kaldırdık ve sahte alan adını engelledik.','Our IT Security team checked the <b>"Your password expires in 2 hours"</b> email you reported: it was fake. The same email went to 12 more people in the team; we removed it from every inbox and blocked the fake domain.')}</p><p>${T('İlk gününde harika bir refleks, teşekkürler!','Great instinct on your first day, thank you!')}</p><p class="sig">Kaan<br>${T('BT Güvenlik Ekibi','IT Security Team')}</p>`};
  if(id==='ceo') return {subject:T('Hediye kartı maili sahteymiş, sağ ol!','The gift card email was fake, thank you!'),
    preview:T('Fisun böyle bir şey istememiş, adresi engelledik.','Fisun never asked for this, we blocked the address.'),
    body:`<p>${T('Nis,','Nis,')}</p><p>${T('Fisun\'un adıyla gelen hediye kartı mailini bildirdiğin için çok teşekkürler. Fisun\'a sorduk, böyle bir şey istememiş. Gmail adresini engelledik ve ekibi de uyardık.','Thanks a lot for reporting the gift card email sent in Fisun\'s name. We asked Fisun: she never sent it. We blocked the Gmail address and warned the team.')}</p><p>${T('Emin olmasan da bildirmen tam olarak doğru hamleydi.','Reporting it even without being sure was exactly the right move.')}</p><p class="sig">Kaan<br>${T('BT Güvenlik Ekibi','IT Security Team')}</p>`};
  return null;
};

/* Other desktop apps: calendar, chat, files, intranet portal. */
window.APPS = function(L){
  const T=(tr,en)=>L==='tr'?tr:en;
  return {
  cal:{title:T('Takvim','Calendar'),day:T('Pazartesi, 7 Aralık','Monday, 7 December'),today:T('Bugün','Today'),
    events:[['09:00','09:30',T('İşe başlangıç','First-day check-in'),T('Resepsiyon','Reception'),'done'],
            ['10:00','10:45',T('Tanışma toplantısı','Intro meeting'),T('Fisun · Oda 2.04','Fisun · Room 2.04'),'next'],
            ['12:30','13:30',T('Hoş geldin yemeği 🍽','Welcome lunch 🍽'),T('Ekip · Kantin','Team · Canteen'),''],
            ['14:00','15:00',T('BT oryantasyonu','IT orientation'),T('Laptop, hesaplar ve güvenlik','Laptop, accounts and security'),''],
            ['16:00','16:30',T('Kahve molası','Coffee break'),T('Deniz ile','With Deniz'),'']]},
  chat:{title:T('Sohbet','Chat'),ph:T('Mesaj yaz ve Enter\'a bas…','Type a message and press Enter…'),
    people:[
      {id:'kaan',n:'Kaan',col:'#C97A2B',st:T('BT Güvenlik · Çevrimiçi','IT Security · Online'),msgs:[T('Merhaba Nis, ben Kaan, BT Güvenlik ekibindenim. Hoş geldin!','Hi Nis, I\'m Kaan from the IT Security team. Welcome!'),T('Güvenlikle ilgili bir sorun olursa buradan yazabilirsin.','If anything security-related comes up, message me here.'),T('Bu arada, şüpheli bir mail görürsen tıklama; "Oltalama bildir" butonunu kullan. BT hemen bakıyor.','By the way, if you see a suspicious email, don\'t click; use the "Report phishing" button. IT checks it right away.')],
        reply:T('Teşekkürler Nis. Şüpheli bir şey görürsen bildirmekten çekinme.','Thanks Nis. If you see anything suspicious, don\'t hesitate to report it.')},
      {id:'fisun',n:'Fisun',col:'#7A4FB3',st:T('Toplantıya hazırlanıyor','Getting ready for a meeting'),msgs:[T('Günaydın Nis, hoş geldin! 10:00\'da Oda 2.04\'te görüşürüz 😊','Good morning Nis, welcome! See you at 10:00 in Room 2.04 😊')],
        reply:T('Ben kimseden hediye kartı istemedim! O mail benden değil, lütfen hemen bildir 🙏','I never asked anyone for gift cards! That email isn\'t from me, please report it right away 🙏'),
        replyBefore:T('Görüşürüz! 😊','See you soon! 😊')},
      {id:'deniz',n:'Deniz',col:'#2E8B6A',st:T('Ekip arkadaşın · Çevrimiçi','Your teammate · Online'),msgs:[T('Hoş geldin Nis! 12:30\'da yemekte görüşürüz 🙂','Welcome Nis! See you at lunch at 12:30 🙂')],
        reply:T('Süper, kantinde görüşürüz!','Great, see you at the canteen!')}]},
  files:{title:T('Dosyalar','Files'),items:[[T('Hoş_geldin_rehberi.pdf','Welcome_guide.pdf'),'PDF'],[T('Ofis_planı.png','Office_map.png'),'PNG'],[T('İş_sözleşmesi.pdf','Employment_contract.pdf'),'PDF'],[T('Ekip_listesi.xlsx','Team_list.xlsx'),'XLS']]},
  portal:{nav:[T('Ana sayfa','Home'),T('Ekibim','My team'),T('İK','HR'),T('BT Destek','IT Support')],hello:T('Hoş geldin, Nis!','Welcome, Nis!'),
    sub:T('İlk gün kontrol listen ve ekibin burada.','Your first-day checklist and your team, all in one place.'),
    checkT:T('İlk gün kontrol listesi','First-day checklist'),
    check:[[T('Laptopunu aç ve oturum aç','Open your laptop and sign in'),1],[T('Gelen kutunu kontrol et','Check your inbox'),1],[T('10:00 Tanışma toplantısı','10:00 Intro meeting'),0],[T('12:30 Hoş geldin yemeği','12:30 Welcome lunch'),0],[T('14:00 BT oryantasyonu','14:00 IT orientation'),0]],
    teamT:T('Ekip organizasyon şeması','Team organisation chart'),
    top:['Fisun',T('Ekip Yöneticisi','Team Manager')],
    mid:[['Deniz',T('Eğitim Uzmanı','Learning Specialist'),'#2E8B6A'],['Nis',T('Yeni · Sen','New · You'),'#53805E']],
    support:[T('BT Güvenlik','IT Security'),T('Kaan · guvenlik@digisapienhr.com','Kaan · security@digisapienhr.com')],
    secT:T('Güvenlik hatırlatması','Security reminder'),sec:T('Şüpheli bir mail mi gördün? Tıklama, "Oltalama bildir" butonunu kullan.','Seen a suspicious email? Don\'t click, use the "Report phishing" button.')},
  done:{t:T('Toplantıya hazır mısın?','Ready for the meeting?'),s:T('İncelemeyi bitirdiysen toplantıya geç; kararların değerlendirilecek.','If you\'ve finished reviewing, go to the meeting; your decisions will be assessed.'),go:T('Toplantıya geç','Go to the meeting')},
  timeup:{t:T('Süre doldu, toplantı başladı','Time\'s up, the meeting has started'),s:T('Fisun seni Oda 2.04\'te bekliyor. Karar vermediğin mailler değerlendirmede eksik sayılacak.','Fisun is waiting for you in Room 2.04. Emails you didn\'t decide on will count as missed in your assessment.'),go:T('Sonuçları gör','See your results')}
  };
};

/* Chat replies: matched by intent and by what has happened in the inbox, never the same line twice in a row. */
window.CHATBOT = function(L){
  const T=(tr,en)=>L==='tr'?tr:en;
  return {
  intents:{
    gift:['hediye','gift','kart','card','kod','code'],
    verify:['mail','e-posta','eposta','posta','sen mi','siz mi','sizden','senden','from you','emin','teyit','dogru mu','gercek mi','verify','confirm','really you','did you','gonderdin','gonderdiniz','attin','istedin','istediniz','sahte','fake','suphe','suspicious','sure'],
    report:['bildir','report'],
    password:['sifre','password','link','baglanti','parola'],
    lunch:['yemek','ogle','kantin','lunch','canteen','food','yer ayir'],
    meeting:['toplanti','meeting','oda','room','gundem','agenda','10:00','10.00','pdf'],
    thanks:['tesekkur','sagol','sag ol','eyvallah','thanks','thank','thx','cok iyi','super'],
    bye:['gorusuruz','gorusmek','bye','see you','hosca','sonra'],
    greet:['merhaba','selam','gunaydin','hello','hey','good morning','hi '],
    how:['nasil','how are','naber','ne haber']
  },
  people:{
    fisun:{order:['gift','verify','report','password','meeting','lunch','thanks','bye','how','greet'],
      gift:c=>c.ceoArrived?[T('Hayır Nis, ben kimseden hediye kartı istemedim! O mail benden değil. Lütfen hemen "Oltalama bildir" ile bildir 🙏','No Nis, I never asked anyone for gift cards! That email is not from me. Please report it with "Report phishing" right away 🙏'),T('Kesinlikle ben değilim. Benim adresim fisun@digisapienhr.com, Gmail kullanmıyorum. Bildirirsen BT hemen engeller.','Definitely not me. My address is fisun@digisapienhr.com, I don\'t use Gmail. If you report it, IT will block it right away.')]
        :[T('Hediye kartı mı? Ben böyle bir şey istemem. Öyle bir mail gelirse benden değildir, bildir lütfen.','Gift cards? I would never ask for that. If such an email comes in, it\'s not from me, please report it.')],
      verify:c=>c.ceoReported?[T('Kaan\'dan duydum, o sahte maili bildirmişsin. Çok iyi yaptın! 👏','I heard from Kaan that you reported that fake email. Well done! 👏')]
        :c.ceoArrived?[T('İyi ki sordun! Bu sabah sana sadece toplantı gündemini gönderdim. Hediye kartı isteyen o mail benden değil, lütfen bildir.','Good thing you asked! This morning I only sent you the meeting agenda. That gift card email is not from me, please report it.'),T('Benim adresim fisun@digisapienhr.com. Başka bir adresten gelen her şey sahte; "Oltalama bildir" ile gönder.','My address is fisun@digisapienhr.com. Anything from another address is fake; send it with "Report phishing".')]
        :[T('Bu sabah sana sadece toplantı gündemini gönderdim, fisun@digisapienhr.com adresinden. Başka bir adresten bir şey gelirse benden değildir.','This morning I only sent you the meeting agenda, from fisun@digisapienhr.com. If anything comes from another address, it\'s not from me.'),T('Emin olmadığında sorman çok doğru. Gündem dışında senden bir şey istemedim.','Asking when you\'re not sure is exactly right. Apart from the agenda, I haven\'t asked you for anything.')],
      report:c=>c.ceoArrived&&!c.ceoReported?[T('Evet, lütfen bildir! O hediye kartı maili benden değil.','Yes, please report it! That gift card email is not from me.')]:[T('Şüphelendiğin bir şeyi bildirmen çok doğru, emin olmana gerek yok.','Reporting something you\'re suspicious of is exactly right, you don\'t need to be sure.'),T('Aferin, bildirmek her zaman doğru hamle.','Good call, reporting is always the right move.')],
      password:[T('Ben senden asla şifre istemem; BT de istemez. Öyle bir şey görürsen bildir.','I would never ask for your password, and neither would IT. If you see that, report it.')],
      meeting:[T('10:00\'da Oda 2.04\'te. Bir şey hazırlamana gerek yok 😊','10:00 in Room 2.04. No need to prepare anything 😊'),T('Gündemi mailde PDF olarak gönderdim, istersen göz at.','I sent the agenda as a PDF in the email, have a look if you like.')],
      lunch:[T('Ekip yemeğine ben de geleceğim, orada daha rahat sohbet ederiz.','I\'ll join the team lunch too, we can chat more there.')],
      thanks:[T('Rica ederim! 😊','You\'re welcome! 😊'),T('Ne demek, her zaman.','Any time.')],
      bye:[T('Görüşürüz! 😊','See you! 😊'),T('Birazdan görüşürüz.','See you in a bit.')],
      how:[T('İyiyim, teşekkürler! Toplantıya hazırlanıyorum. Senin ilk günün nasıl gidiyor?','I\'m good, thanks! Getting ready for the meeting. How\'s your first day going?')],
      greet:[T('Günaydın Nis!','Good morning Nis!'),T('Merhaba Nis, nasılsın?','Hi Nis, how are you?')],
      fallback:[T('Şu an toplantıya hazırlanıyorum, 10:00\'da konuşalım mı?','I\'m getting ready for the meeting right now, shall we talk at 10:00?'),T('Toplantıda detaylıca konuşalım 🙂','Let\'s talk about it in detail at the meeting 🙂'),T('Not aldım, birazdan görüşünce bakarız.','Noted, we\'ll look at it when we meet shortly.')]},
    kaan:{order:['password','gift','verify','report','thanks','bye','how','greet','lunch','meeting'],
      password:[T('BT asla mail ya da mesajla şifre istemez. Şifreni isteyen bir mail geldiyse tıklama, "Oltalama bildir" ile gönder.','IT will never ask for your password by email or message. If an email asks for it, don\'t click; send it with "Report phishing".'),T('Linkin üstüne gelip adrese bak: digisapienhr.com değilse sahtedir.','Hover over the link and check the address: if it isn\'t digisapienhr.com, it\'s fake.')],
      gift:[T('Hediye kartı isteyen mailler klasik bir dolandırıcılık. Göndereni Fisun\'a ayrıca sor ve maili bildir.','Emails asking for gift cards are a classic scam. Double-check with Fisun separately and report the email.')],
      verify:c=>c.reports>0?[T('Bildirimlerin bize ulaştı, teşekkürler! Başka şüpheli bir şey varsa onu da gönder.','Your reports reached us, thanks! If there\'s anything else suspicious, send that too.'),T('Emin olmadığın her maili bildirebilirsin; zararsız çıksa bile sorun değil.','You can report any email you\'re not sure about; it\'s fine even if it turns out harmless.')]
        :[T('Emin olmadığın bir mail varsa tıklama; "Oltalama bildir" ile bize gönder, birkaç dakika içinde bakarız.','If you\'re not sure about an email, don\'t click; send it to us with "Report phishing" and we\'ll look within minutes.'),T('Önce gönderenin adına tıklayıp gerçek adresi kontrol et. Şirket dışı bir adresse dikkat!','First click the sender\'s name and check the real address. Watch out if it\'s outside the company!')],
      report:[T('Bildirimin bize ulaşınca hemen inceliyoruz. Emin olmana gerek yok.','We look at every report right away. You don\'t need to be sure.'),T('Araç çubuğundaki kırmızı "Oltalama bildir" butonunu kullanman yeterli.','Just use the red "Report phishing" button in the toolbar.')],
      thanks:[T('Rica ederim, iyi iş!','You\'re welcome, good job!'),T('Ne demek, güvenlik hepimizin işi.','Any time, security is everyone\'s job.')],
      bye:[T('Görüşürüz, kolay gelsin!','See you, have a good day!')],
      how:[T('İyiyim, sağ ol! Senin ilk günün nasıl gidiyor?','Good, thanks! How\'s your first day going?')],
      greet:[T('Selam Nis!','Hi Nis!'),T('Merhaba, nasıl yardımcı olabilirim?','Hi, how can I help?')],
      lunch:[T('Ben BT ekibiyle yiyorum ama afiyet olsun!','I\'m having lunch with the IT team, but enjoy!')],
      meeting:[T('14:00\'teki BT oryantasyonunda görüşürüz, laptop ve hesaplarını birlikte kuracağız.','See you at the 14:00 IT orientation, we\'ll set up your laptop and accounts together.')],
      fallback:[T('Güvenlikle ilgili her soruda buradayım.','I\'m here for any security question.'),T('Şüpheli bir şey görürsen bana yazman yeterli.','If you see anything suspicious, just message me.')]},
    deniz:{order:['lunch','gift','verify','report','password','meeting','thanks','bye','how','greet'],
      lunch:[T('12:30\'da kantinde, sana pencere kenarında yer ayırdık 🙂','12:30 at the canteen, we saved you a seat by the window 🙂'),T('Cuma günleri tatlı da var, bugün şanslıysak çıkar 😄','There\'s dessert on Fridays, maybe we\'ll get lucky today 😄')],
      gift:[T('Hediye kartı mı? Fisun asla böyle bir şey istemez, bence bildir.','Gift cards? Fisun would never ask for that, I\'d report it.')],
      verify:[T('Emin olamadığın bir mail varsa Kaan\'a ya da BT Güvenlik\'e sor; çok hızlı bakıyorlar.','If you\'re not sure about an email, ask Kaan or IT Security; they look very quickly.'),T('Ben de ilk haftamda tuhaf bir mail almıştım, bildirdim ve sahte çıktı. Sormak her zaman iyi.','I got a strange email in my first week too, reported it and it was fake. Asking is always good.')],
      report:[T('Bildirmek en doğrusu, aferin!','Reporting is the right call, nice!')],
      password:[T('Şifreni kimseyle paylaşma, BT bile istemez.','Never share your password, not even IT asks for it.')],
      meeting:[T('Fisun\'la toplantın 10:00\'da değil mi? Çok tatlıdır, merak etme.','Your meeting with Fisun is at 10:00, right? She\'s lovely, don\'t worry.')],
      thanks:[T('Rica ederim!','You\'re welcome!'),T('Ne demek 🙂','No problem 🙂')],
      bye:[T('Görüşürüz! 👋','See you! 👋'),T('Kantinde görüşürüz!','See you at the canteen!')],
      how:[T('İyiyim! Senin ilk günün nasıl gidiyor, alıştın mı?','I\'m good! How\'s your first day, settling in?')],
      greet:[T('Selam Nis! Nasıl gidiyor ilk gün?','Hi Nis! How\'s the first day going?'),T('Hey! 👋','Hey! 👋')],
      fallback:[T('Haha, yemekte konuşuruz 😄','Haha, let\'s talk at lunch 😄'),T('Bir şeye ihtiyacın olursa yaz, buradayım.','If you need anything, just write, I\'m here.'),T('Anladım! Başka bir şey var mı?','Got it! Anything else?')]}
  }};
};
