const $ = s => document.querySelector(s);
const src = p => encodeURI(p); // gère les espaces dans les noms de fichiers
const API = (CONFIG.supabaseUrl || "").replace(/\/+$/, "");
let current = null;
let currentLang = localStorage.getItem("site-language") === "en" ? "en" : "fr";

const TEXT = {
  fr: {
    nav:"Navigation principale", commitments:"Nos engagements", map_title:"Douala, Cameroun", location:"Douala, Cameroun",
    nav_home:"Accueil", nav_catalog:"Catalogue", nav_contact:"Contact", menu:"Ouvrir le menu", close:"Fermer",
    skip_content:"Aller au contenu", hero_eyebrow:"Alan House · Douala",
    hero_title:"Des appartements meublés à Douala, pensés pour vos séjours",
    hero_text:"Découvrez les logements Alan House et adressez votre demande de séjour à notre équipe. Toute réservation est confirmée par l’établissement.",
    hero_btn:"Voir les appartements", hero_contact:"Parler à Alan House",
    intro_eyebrow:"L’esprit Alan House", intro_title:"Un lieu à soi, le temps de votre séjour.",
    intro_text:"Alan House propose des appartements meublés à Douala. Parcourez les logements, consultez leurs informations et échangez avec l’équipe pour préparer votre séjour.",
    benefits_eyebrow:"L’essentiel, simplement", benefits_title:"Pourquoi choisir Alan House ?",
    benefit_home_title:"Des logements meublés", benefit_home_text:"Des appartements aménagés pour vous accueillir à Douala.",
    benefit_choice_title:"Quatre logements à découvrir", benefit_choice_text:"Chaque fiche présente les détails disponibles pour vous aider à choisir.",
    benefit_contact_title:"Une demande, puis confirmation", benefit_contact_text:"Chaque demande de séjour est à confirmer par l’établissement.",
    cat_eyebrow:"Votre prochain séjour", cat_title:"Catalogue", cat_intro:"Découvrez les quatre logements Alan House à Douala.",
    faq_eyebrow:"À savoir", faq_title:"Questions fréquentes",
    faq_intro:"Les informations propres à votre séjour sont à confirmer directement avec Alan House.",
    faq_booking_q:"Comment faire une demande de réservation ?",
    faq_booking_a:"Choisissez un logement et remplissez le formulaire pour préparer votre demande dans WhatsApp, puis validez son envoi dans l’application. Vous pouvez aussi contacter Alan House. L’envoi n’est pas une confirmation : l’établissement doit confirmer la réservation.",
    faq_price_q:"Les tarifs affichés sont-ils définitifs ?",
    faq_price_a:"Les tarifs indiqués sur les fiches sont ceux actuellement renseignés. Confirmez le tarif et les éventuelles options avec Alan House avant votre séjour.",
    faq_arrival_q:"Comment s’organise l’arrivée ?",
    faq_arrival_a:"Les modalités d’arrivée sont à convenir avec l’établissement. Indiquez vos dates et vos questions dans votre demande afin de les préciser avec l’équipe.",
    faq_stay_q:"Puis-je poser une question sur la durée du séjour ?",
    faq_stay_a:"Oui. Précisez la durée envisagée dans le champ de message ou lors de votre échange avec Alan House ; les conditions seront confirmées par l’établissement.",
    faq_contact_q:"Comment contacter Alan House ?",
    faq_contact_a:"Utilisez les boutons WhatsApp ou e-mail dans la section Contact pour adresser votre question à l’équipe.",
    contact_eyebrow:"Parlons de votre séjour", contact_title:"Contactez Alan House",
    contact_text:"Une question sur un logement ou votre séjour à Douala ? Écrivez-nous. Toute réservation doit être confirmée par l’établissement.",
    wa_btn:"Écrire sur WhatsApp", mail_btn:"Envoyer un e-mail", f_contact:"Contact", f_assist:"Assistance",
    footer_tagline:"Appartements meublés à Douala",
    footer_contact:"Pour toute question ou demande de séjour, contactez Alan House.",
    footer_contact_link:"Accéder aux contacts", footer_location_title:"Localisation", rights:"Tous droits réservés.",
    request_eyebrow:"Votre séjour", book_title:"Envoyer une demande",
    request_note:"Ce formulaire prépare votre demande et ouvre WhatsApp. Validez son envoi dans l’application. Toute réservation sera confirmée par l’établissement ; aucun paiement en ligne n’est effectué ici.",
    f_last:"Nom", f_first:"Prénom", f_email:"Adresse e-mail", f_phone:"Numéro de téléphone",
    f_in:"Date d’arrivée", f_out:"Date de départ", f_options:"Demandes à préciser",
    options_note:"Ces demandes sont à confirmer par l’établissement et ne constituent pas des services garantis.",
    o1:"Transfert depuis l’aéroport",
    o2:"Ménage supplémentaire", o3:"Petit-déjeuner", o4:"Lit bébé", o5:"Arrivée tardive",
    f_other:"Autre demande (facultatif)", send:"Transmettre ma demande", sent_title:"Demande prête à être envoyée",
    sent_text:"Votre demande est préremplie dans WhatsApp. Validez son envoi dans l’application. Elle ne constitue pas une réservation confirmée : l’établissement doit vous confirmer les modalités du séjour.",
    close_btn:"Fermer", available:"Disponible", unavailable:"Indisponible",
    availabilityUnknown:"Disponibilité à confirmer auprès d’Alan House.",
    unavailableUntil:"Indisponible jusqu’au {date} ({days} {unit} restant{suffix}). Les demandes avec une arrivée avant cette date ne pourront pas être acceptées.",
    unavailableForever:"Cet appartement est actuellement indisponible, sans date de retour renseignée.",
    availableFrom:"Les réservations sont possibles à partir du {date}.",
    unavailableError:"Cet appartement est indisponible pour les dates choisies. Choisissez une arrivée après le {date}.",
    unavailableForeverError:"Cet appartement est actuellement indisponible. Vous ne pouvez pas envoyer une demande de réservation pour le moment.",
    requiredError:"Veuillez remplir tous les champs obligatoires.", emailError:"L’adresse e-mail n’est pas valide.",
    datesError:"La date de départ doit être après la date d’arrivée.", reserve:"Envoyer une demande",
    photo:"Photo {number}", bookApartment:"Voir {name}", day:"jour", days:"jours",
    whatsappBooking:"Bonjour, je souhaite faire une demande de séjour :\n• Logement : {apartment}\n• Nom : {name}\n• E-mail : {email}\n• Téléphone : {phone}\n• Arrivée : {arrival}\n• Départ : {departure}\n• Demandes à préciser : {options}\n• Message : {message}",
    noOptions:"aucune", noMessage:"–", contactGreeting:"Bonjour, j’aimerais avoir des informations."
  },
  en: {
    nav:"Main navigation", commitments:"Our commitments", map_title:"Douala, Cameroon", location:"Douala, Cameroon",
    nav_home:"Home", nav_catalog:"Apartments", nav_contact:"Contact", menu:"Open menu", close:"Close",
    skip_content:"Skip to content", hero_eyebrow:"Alan House · Douala",
    hero_title:"Furnished apartments in Douala, made for your stay",
    hero_text:"Explore Alan House apartments and send our team a stay request. Every reservation is confirmed by the property.",
    hero_btn:"Explore apartments", hero_contact:"Talk to Alan House",
    intro_eyebrow:"The Alan House experience", intro_title:"A place of your own for the duration of your stay.",
    intro_text:"Alan House offers furnished apartments in Douala. Explore the accommodation, review the available details and get in touch with the team to plan your stay.",
    benefits_eyebrow:"The essentials, simply", benefits_title:"Why choose Alan House?",
    benefit_home_title:"Furnished accommodation", benefit_home_text:"Apartments furnished for your stay in Douala.",
    benefit_choice_title:"Four accommodations to explore", benefit_choice_text:"Each listing shares the available details to help you choose.",
    benefit_contact_title:"Request, then confirmation", benefit_contact_text:"Every stay request must be confirmed by the property.",
    cat_eyebrow:"Your next stay", cat_title:"Apartments", cat_intro:"Explore the four Alan House accommodations in Douala.",
    faq_eyebrow:"Good to know", faq_title:"Frequently asked questions",
    faq_intro:"Details specific to your stay should be confirmed directly with Alan House.",
    faq_booking_q:"How do I request a reservation?",
    faq_booking_a:"Choose an apartment and fill in the form to prepare your request in WhatsApp, then confirm sending it in the app. You can also contact Alan House. Submitting a request is not a confirmation: the property must confirm the reservation.",
    faq_price_q:"Are the listed rates final?",
    faq_price_a:"The rates shown on the listings are the ones currently provided. Confirm the rate and any requested options with Alan House before your stay.",
    faq_arrival_q:"How is arrival arranged?",
    faq_arrival_a:"Arrival arrangements should be agreed with the property. Include your dates and questions in your request so you can confirm the details with the team.",
    faq_stay_q:"Can I ask about the length of my stay?",
    faq_stay_a:"Yes. Include your planned length of stay in the message field or discuss it with Alan House; the property will confirm the terms.",
    faq_contact_q:"How can I contact Alan House?",
    faq_contact_a:"Use the WhatsApp or email buttons in the Contact section to send your question to the team.",
    contact_eyebrow:"Let's talk about your stay", contact_title:"Contact Alan House",
    contact_text:"Have a question about an apartment or your stay in Douala? Get in touch. Every reservation must be confirmed by the property.",
    wa_btn:"Message us on WhatsApp", mail_btn:"Send an email", f_contact:"Contact", f_assist:"Assistance",
    footer_tagline:"Furnished apartments in Douala",
    footer_contact:"For questions or a stay request, contact Alan House.",
    footer_contact_link:"Go to contact options", footer_location_title:"Location", rights:"All rights reserved.",
    request_eyebrow:"Your stay", book_title:"Send a request",
    request_note:"This form prepares your request and opens WhatsApp. Confirm sending it in the app. Every reservation is subject to confirmation by the property; no online payment takes place here.",
    f_last:"Last name", f_first:"First name", f_email:"Email address", f_phone:"Phone number",
    f_in:"Arrival date", f_out:"Departure date", f_options:"Requests to discuss",
    options_note:"These requests must be confirmed by the property and are not guaranteed services.",
    o1:"Airport transfer",
    o2:"Extra cleaning", o3:"Breakfast", o4:"Baby cot", o5:"Late check-in",
    f_other:"Other request (optional)", send:"Continue with request", sent_title:"Request ready to send",
    sent_text:"Your request is pre-filled in WhatsApp. Confirm sending it in the app. It is not a confirmed reservation: the property must confirm the stay details.",
    close_btn:"Close", available:"Available", unavailable:"Unavailable",
    availabilityUnknown:"Availability to be confirmed with Alan House.",
    unavailableUntil:"Unavailable until {date} ({days} {unit} remaining). Requests with an arrival before this date cannot be accepted.",
    unavailableForever:"This apartment is currently unavailable, with no return date provided.",
    availableFrom:"Bookings are available from {date}.",
    unavailableError:"This apartment is unavailable for the selected dates. Choose a check-in after {date}.",
    unavailableForeverError:"This apartment is currently unavailable. You cannot send a booking request at this time.",
    requiredError:"Please complete all required fields.", emailError:"The email address is invalid.",
    datesError:"The check-out date must be after the check-in date.", reserve:"Send a request",
    photo:"Photo {number}", bookApartment:"View {name}", day:"day", days:"days",
    whatsappBooking:"Hello, I would like to request a stay:\n• Accommodation: {apartment}\n• Name: {name}\n• Email: {email}\n• Phone: {phone}\n• Arrival: {arrival}\n• Departure: {departure}\n• Requests to discuss: {options}\n• Message: {message}",
    noOptions:"none", noMessage:"–", contactGreeting:"Hello, I would like some information."
  }
};
const text = (key, values = {}) => Object.keys(values).reduce(
  (result, name) => result.replace("{" + name + "}", values[name]),
  TEXT[currentLang][key] || key
);
const apartmentText = (a, key) => a[key + (currentLang === "en" ? "_en" : "")] || a[key];
const formatDate = date => new Intl.DateTimeFormat(currentLang === "en" ? "en-GB" : "fr-FR").format(new Date(date + "T00:00:00"));
const today = () => new Date().toISOString().slice(0,10);
const statusFor = a => indispos[a.id] || {};
const indisponibleJusqua = a => statusFor(a).indisponible_jusqua || "";
const availabilityKnown = a => availabilityLoaded && typeof statusFor(a).disponible === "boolean";
const dispo = a => availabilityKnown(a) && (statusFor(a).disponible !== false || (!!indisponibleJusqua(a) && indisponibleJusqua(a) < today()));

function setLanguage(lang){
  currentLang = lang === "en" ? "en" : "fr";
  localStorage.setItem("site-language", currentLang);
  document.documentElement.lang = currentLang;
  document.title = currentLang === "en" ? "Alan House | Furnished apartments in Douala" : "Alan House | Appartements meublés à Douala";
  document.querySelector('meta[name="description"]').content = currentLang === "en"
    ? "Explore Alan House furnished apartments in Douala and send the property a stay request."
    : "Découvrez les appartements meublés Alan House à Douala et adressez votre demande de séjour à l’établissement.";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = text(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", text(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = text(el.dataset.i18nTitle); });
  document.querySelectorAll("[data-option]").forEach(el => { el.value = text(el.dataset.option); });
  document.querySelectorAll("[data-lang]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.lang === currentLang)));
  $("#waContact").href = "https://wa.me/" + (CONFIG.whatsapp || "").replace(/\D/g, "") + "?text=" + encodeURIComponent(text("contactGreeting"));
  renderGrid();
}

/* Disponibilité (gérée depuis admin.html) */
let indispos = {};
let availabilityLoaded = false;
async function chargerDispos(){
  if(!CONFIG.supabaseUrl || !CONFIG.supabaseKey) return;
  try{
    const r = await fetch(API + "/rest/v1/appartements_statut?select=id,disponible,indisponible_jusqua",
      {headers:{"apikey":CONFIG.supabaseKey,"Authorization":"Bearer "+CONFIG.supabaseKey}});
    if(!r.ok) throw new Error(await r.text());
    (await r.json()).forEach(x => indispos[x.id] = x);
    availabilityLoaded = true;
    renderGrid();
  }catch(x){ console.error("Disponibilités indisponibles", x); }
}

/* Catalogue */
const grid = $("#grid");
function renderGrid(){
  grid.innerHTML = "";
  APPARTS.forEach(a=>{
    const known = availabilityKnown(a);
    const ok = known && dispo(a);
    const state = known ? (ok ? "available" : "unavailable") : "availabilityUnknown";
    const b = document.createElement("button");
    b.className = "card" + (known && !ok ? " off" : ""); b.type = "button";
    b.setAttribute("aria-label", text("bookApartment", {name:apartmentText(a,"nom")}) + " (" + text(state) + ")");
    b.innerHTML = `<div class="ph"><img src="${src(a.cover || a.photos[0])}" alt="${apartmentText(a,"nom")}" loading="lazy" onerror="this.remove()">${known && !ok ? `<span class="badge">${text("unavailable")}</span>` : ""}</div>
      <div class="meta"><div class="meta-title"><h3>${apartmentText(a,"nom")}</h3><span class="availability-status"><span class="status-dot ${!known ? "unknown" : ok ? "" : "off"}" role="img" aria-label="${text(state)}" title="${text(state)}"></span><span>${text(state)}</span></span></div><p>${apartmentText(a,"resume")}</p><div class="price">${apartmentText(a,"prix")}</div></div>`;
    b.onclick = () => openDetail(a);
    grid.appendChild(b);
  });
}
setLanguage(currentLang);
chargerDispos();

/* Fiche */
function updateDetail(){
  if(!current) return;
  $("#dTitle").textContent = apartmentText(current,"nom");
  $("#dDesc").textContent = apartmentText(current,"desc");
  $("#dPrice").textContent = apartmentText(current,"prix");
  $("#dBook").textContent = text("reserve");
  $("#dList").innerHTML = apartmentText(current,"infos").map(x=>`<li>${x}</li>`).join("");
  renderAvailabilityNote($("#detailAvailability"), current);
}
function showPhoto(i){
  $("#dMain").src = src(current.photos[i]);
  $("#dMain").alt = apartmentText(current,"nom") + " – " + text("photo", {number:i+1});
  [...$("#dThumbs").children].forEach((t,k)=>t.setAttribute("aria-current", k===i));
}
function openDetail(a){
  current = a;
  updateDetail();
  const th = $("#dThumbs"); th.innerHTML = "";
  a.photos.forEach((p,i)=>{
    const t = document.createElement("button");
    t.type = "button"; t.setAttribute("aria-label",text("photo", {number:i+1}));
    t.innerHTML = `<img src="${src(p)}" alt="" onerror="this.remove()">`;
    t.onclick = () => showPhoto(i);
    th.appendChild(t);
  });
  showPhoto(0);
  $("#dlgDetail").showModal();
}

function renderAvailabilityNote(note, a){
  const until = indisponibleJusqua(a);
  note.hidden = false;
  const known = availabilityKnown(a);
  note.classList.toggle("available", known && dispo(a));
  note.classList.toggle("unconfirmed", !known);
  if(!known){
    note.textContent = text("availabilityUnknown");
    return;
  }
  if(dispo(a)){
    note.textContent = text("available");
    return;
  }
  if(until){
    const days = Math.max(1, Math.ceil((new Date(until + "T00:00:00") - new Date(today() + "T00:00:00")) / 86400000) + 1);
    note.textContent = text("unavailableUntil", {
      date:formatDate(until), days, unit:text(days === 1 ? "day" : "days"),
      suffix:currentLang === "fr" && days > 1 ? "s" : ""
    });
  }else{
    note.textContent = text("unavailableForever");
  }
}

/* Réservation */
$("#dBook").onclick = () => {
  $("#dlgDetail").close();
  $("#bSum").textContent = apartmentText(current,"nom") + " · " + apartmentText(current,"prix");
  $("#form").hidden = false; $("#ok").hidden = true; $("#err").textContent = "";
  renderAvailabilityNote($("#bookingAvailability"), current);
  $("#form").arrivee.min = today(); $("#form").depart.min = today();
  $("#dlgBook").showModal();
};

$("#form").addEventListener("submit", async e=>{
  e.preventDefault();
  const f = e.target, err = $("#err");
  const d = {
    appartement: apartmentText(current,"nom"),
    nom: f.nom.value.trim(), prenom: f.prenom.value.trim(),
    email: f.email.value.trim(), tel: f.tel.value.trim(),
    arrivee: f.arrivee.value, depart: f.depart.value,
    options: [...f.querySelectorAll('[name=options]:checked')].map(o=>o.value),
    message: f.message.value.trim(), date_envoi: new Date().toISOString()
  };
  if(!d.nom||!d.prenom||!d.email||!d.tel||!d.arrivee||!d.depart){err.textContent=text("requiredError");return;}
  if(!/^\S+@\S+\.\S+$/.test(d.email)){err.textContent=text("emailError");return;}
  if(d.depart <= d.arrivee){err.textContent=text("datesError");return;}
  const unavailableUntil = indisponibleJusqua(current);
  if(availabilityKnown(current) && !dispo(current)){
    if(!unavailableUntil){err.textContent=text("unavailableForeverError");return;}
    if(d.arrivee <= unavailableUntil){
      err.textContent=text("unavailableError", {date:formatDate(unavailableUntil)});
      return;
    }
  }
  err.textContent = "";

  // Ouvre WhatsApp tout de suite (évite le blocage des popups)
  const txt = text("whatsappBooking", {
    apartment:d.appartement, name:d.prenom + " " + d.nom, email:d.email, phone:d.tel,
    arrival:d.arrivee, departure:d.depart, options:d.options.join(", ") || text("noOptions"),
    message:d.message || text("noMessage")
  });
  const wa = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(txt);
  const win = window.open("", "_blank");
  $("#send").disabled = true;

  // Enregistrement en base de données
  try{
    if(CONFIG.supabaseUrl && CONFIG.supabaseKey){
      const {date_envoi, ...row} = d;
      const r = await fetch(API + "/rest/v1/reservations", {
        method:"POST",
        headers:{"Content-Type":"application/json","apikey":CONFIG.supabaseKey,"Authorization":"Bearer "+CONFIG.supabaseKey,"Prefer":"return=minimal"},
        body:JSON.stringify(row)
      });
      if(!r.ok) throw new Error(await r.text());
    }else{
      const all = JSON.parse(localStorage.getItem("reservations")||"[]"); all.push(d);
      localStorage.setItem("reservations", JSON.stringify(all)); // test uniquement
    }
  }catch(x){ console.error("Enregistrement impossible", x); }

  if(win) win.location = wa; else location.href = wa;
  $("#send").disabled = false;
  f.reset(); f.hidden = true; $("#ok").hidden = false;
});

/* Divers */
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>b.closest("dialog").close());
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close()}));
$("#burger").onclick = () => { const o = $("#nav").classList.toggle("open"); $("#burger").setAttribute("aria-expanded", o); };
$("#nav").addEventListener("click",e=>{if(e.target.tagName==="A"){$("#nav").classList.remove("open");$("#burger").setAttribute("aria-expanded","false")}});
document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => {
  setLanguage(button.dataset.lang);
  if(current && $("#dlgDetail").open) updateDetail();
}));
$("#mailContact").href = "mailto:" + CONFIG.email;
$("#yr").textContent = new Date().getFullYear();

if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window){
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold:.12});
  document.querySelectorAll(".reveal").forEach(section => revealObserver.observe(section));
}else{
  document.querySelectorAll(".reveal").forEach(section => section.classList.add("is-visible"));
}