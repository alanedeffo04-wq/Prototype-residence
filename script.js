const $ = s => document.querySelector(s);
const src = p => encodeURI(p); // gère les espaces dans les noms de fichiers
const API = (CONFIG.supabaseUrl || "").replace(/\/+$/, "");
let current = null;
let currentLang = localStorage.getItem("site-language") === "en" ? "en" : "fr";

const TEXT = {
  fr: {
    nav:"Navigation principale", commitments:"Nos engagements", map_title:"Douala, Cameroun", location:"Douala, Cameroun",
    nav_home:"Accueil", nav_catalog:"Catalogue", nav_contact:"Contact", menu:"Ouvrir le menu", close:"Fermer",
    hero_title:"Séjournez au cœur de la ville, comme chez vous",
    hero_text:"Des appartements meublés et équipés, à deux pas de tout. Choisissez le vôtre et réservez en quelques minutes.",
    hero_btn:"Voir les appartements", a1:"Assistance 24h/24", a2:"Plein centre-ville", a3:"Sécurité",
    cat_title:"Catalogue", contact_title:"Contact",
    contact_text:"Besoin d’informations ? Posez-nous vos questions, nous vous répondons rapidement.",
    wa_btn:"Écrire sur WhatsApp", mail_btn:"Envoyer un e-mail", f_contact:"Contact", f_assist:"Assistance",
    f_assist_txt:"Disponible 24h/24, 7j/7", rights:"Tous droits réservés.",
    book_title:"Réserver", f_last:"Nom", f_first:"Prénom", f_email:"Adresse e-mail", f_phone:"Numéro de téléphone",
    f_in:"Date d’arrivée", f_out:"Date de départ", f_options:"Options", o1:"Transfert depuis l’aéroport",
    o2:"Ménage supplémentaire", o3:"Petit-déjeuner", o4:"Lit bébé", o5:"Arrivée tardive",
    f_other:"Autre demande (facultatif)", send:"Envoyer", sent_title:"Demande envoyée",
    sent_text:"Merci ! Votre demande a bien été transmise. Nous vous recontactons très vite.",
    close_btn:"Fermer", available:"Disponible", unavailable:"Indisponible",
    unavailableUntil:"Indisponible jusqu’au {date} ({days} {unit} restant{suffix}). Les demandes avec une arrivée avant cette date ne pourront pas être acceptées.",
    unavailableForever:"Cet appartement est actuellement indisponible, sans date de retour renseignée.",
    availableFrom:"Les réservations sont possibles à partir du {date}.",
    unavailableError:"Cet appartement est indisponible pour les dates choisies. Choisissez une arrivée après le {date}.",
    unavailableForeverError:"Cet appartement est actuellement indisponible. Vous ne pouvez pas envoyer une demande de réservation pour le moment.",
    requiredError:"Veuillez remplir tous les champs obligatoires.", emailError:"L’adresse e-mail n’est pas valide.",
    datesError:"La date de départ doit être après la date d’arrivée.", reserve:"Choisir les dates",
    photo:"Photo {number}", bookApartment:"Voir {name}", day:"jour", days:"jours",
    whatsappBooking:"Bonjour, je souhaite réserver :\n• Appartement : {apartment}\n• Nom : {name}\n• E-mail : {email}\n• Téléphone : {phone}\n• Arrivée : {arrival}\n• Départ : {departure}\n• Options : {options}\n• Message : {message}",
    noOptions:"aucune", noMessage:"–", contactGreeting:"Bonjour, j’aimerais avoir des informations."
  },
  en: {
    nav:"Main navigation", commitments:"Our commitments", map_title:"Douala, Cameroon", location:"Douala, Cameroon",
    nav_home:"Home", nav_catalog:"Apartments", nav_contact:"Contact", menu:"Open menu", close:"Close",
    hero_title:"Stay in the heart of the city and feel at home",
    hero_text:"Fully furnished and equipped apartments, close to everything. Choose yours and book in just a few minutes.",
    hero_btn:"View apartments", a1:"24/7 assistance", a2:"City centre", a3:"Security",
    cat_title:"Apartments", contact_title:"Contact",
    contact_text:"Need more information? Send us your questions and we’ll get back to you quickly.",
    wa_btn:"Message us on WhatsApp", mail_btn:"Send an email", f_contact:"Contact", f_assist:"Assistance",
    f_assist_txt:"Available 24/7", rights:"All rights reserved.",
    book_title:"Book", f_last:"Last name", f_first:"First name", f_email:"Email address", f_phone:"Phone number",
    f_in:"Check-in date", f_out:"Check-out date", f_options:"Options", o1:"Airport transfer",
    o2:"Extra cleaning", o3:"Breakfast", o4:"Baby cot", o5:"Late check-in",
    f_other:"Other request (optional)", send:"Send", sent_title:"Request sent",
    sent_text:"Thank you! Your request has been sent. We’ll get back to you shortly.",
    close_btn:"Close", available:"Available", unavailable:"Unavailable",
    unavailableUntil:"Unavailable until {date} ({days} {unit} remaining). Requests with an arrival before this date cannot be accepted.",
    unavailableForever:"This apartment is currently unavailable, with no return date provided.",
    availableFrom:"Bookings are available from {date}.",
    unavailableError:"This apartment is unavailable for the selected dates. Choose a check-in after {date}.",
    unavailableForeverError:"This apartment is currently unavailable. You cannot send a booking request at this time.",
    requiredError:"Please complete all required fields.", emailError:"The email address is invalid.",
    datesError:"The check-out date must be after the check-in date.", reserve:"Choose dates",
    photo:"Photo {number}", bookApartment:"View {name}", day:"day", days:"days",
    whatsappBooking:"Hello, I would like to book:\n• Apartment: {apartment}\n• Name: {name}\n• Email: {email}\n• Phone: {phone}\n• Check-in: {arrival}\n• Check-out: {departure}\n• Options: {options}\n• Message: {message}",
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
const dispo = a => statusFor(a).disponible !== false || (!!indisponibleJusqua(a) && indisponibleJusqua(a) < today());

function setLanguage(lang){
  currentLang = lang === "en" ? "en" : "fr";
  localStorage.setItem("site-language", currentLang);
  document.documentElement.lang = currentLang;
  document.title = currentLang === "en" ? "Furnished residence in the city centre" : "Résidence meublée en centre-ville";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = text(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", text(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = text(el.dataset.i18nTitle); });
  document.querySelectorAll("[data-option]").forEach(el => { el.value = text(el.dataset.option); });
  document.querySelectorAll("[data-lang]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.lang === currentLang)));
  $("#waContact").href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text("contactGreeting"));
  renderGrid();
}

/* Disponibilité (gérée depuis admin.html) */
let indispos = {};
async function chargerDispos(){
  if(!CONFIG.supabaseUrl || !CONFIG.supabaseKey) return;
  try{
    const r = await fetch(API + "/rest/v1/appartements_statut?select=id,disponible,indisponible_jusqua",
      {headers:{"apikey":CONFIG.supabaseKey,"Authorization":"Bearer "+CONFIG.supabaseKey}});
    if(!r.ok) throw new Error(await r.text());
    (await r.json()).forEach(x => indispos[x.id] = x);
    renderGrid();
  }catch(x){ console.error("Disponibilités indisponibles", x); }
}

/* Catalogue */
const grid = $("#grid");
function renderGrid(){
  grid.innerHTML = "";
  APPARTS.forEach(a=>{
    const ok = dispo(a);
    const b = document.createElement("button");
    b.className = "card" + (ok ? "" : " off"); b.type = "button";
    b.setAttribute("aria-label", text("bookApartment", {name:apartmentText(a,"nom")}) + " (" + text(ok ? "available" : "unavailable") + ")");
    b.innerHTML = `<div class="ph"><img src="${src(a.cover || a.photos[0])}" alt="${apartmentText(a,"nom")}" loading="lazy" onerror="this.remove()">${ok ? "" : `<span class="badge">${text("unavailable")}</span>`}</div>
      <div class="meta"><div class="meta-title"><h3>${apartmentText(a,"nom")}</h3><span class="status-dot ${ok ? "" : "off"}" role="img" aria-label="${text(ok ? "available" : "unavailable")}" title="${text(ok ? "available" : "unavailable")}"></span></div><p>${apartmentText(a,"resume")}</p><div class="price">${apartmentText(a,"prix")}</div></div>`;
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
  note.classList.toggle("available", dispo(a));
  note.hidden = false;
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
  if(!dispo(current)){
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