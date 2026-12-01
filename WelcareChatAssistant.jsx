import { lazy, Suspense, useEffect, useRef, useState } from "react";
import "./clinic-chat.css";
const PhysiotherapistAvatar = lazy(() => import("./PhysiotherapistAvatar.jsx"));

const PHONE = "09633336625";
const MAP = "https://maps.google.com/maps?q=Welcare+Physiotherapy+clinic+Kunnummal+Rd+Kottacherry+Kanhangad";
const STORAGE_KEY = "welcare_chat_history_v1";
const LANG_STORAGE_KEY = "welcare_chat_lang_v1";

const COPY = {
  en: {
    brand: "Welcare AI",
    subtitleIdle: "Physio assistant",
    subtitleBusy: "Replying…",
    assistantLabel: "Welcare AI",
    newChat: "New",
    newChatAria: "Start new conversation",
    welcomeKicker: "Welcare Physiotherapy · English",
    welcomeTitle: "How can we help you move better today?",
    welcomeSub: "Questions are dedicated to physiotherapy, pain & rehab care, clinic timings, home visits, and booking.",
    placeholder: "Ask a physio question…",
    thinking: "Thinking…",
    copy: "Copy",
    copied: "Copied",
    regenerate: "Regenerate",
    directions: "Get directions ↗",
    book: "Request appointment →",
    call: "Call reception",
    whatsapp: "WhatsApp clinic",
    starters: [
      {
        label: "Knee or back pain",
        hint: "Treatments & rehab options",
        prompt: "What physiotherapy treatments help with persistent knee or lower back pain?",
      },
      {
        label: "Book & clinic hours",
        hint: "Mon–Sat timings & directions",
        prompt: "What are your clinic hours, address, and how do I book an appointment?",
      },
      {
        label: "23 clinic treatments",
        hint: "Robotic gloves, hydrotherapy & more",
        prompt: "Can you list the specialised physiotherapy treatments and equipment at Welcare?",
      },
      {
        label: "Home visits & Sunday care",
        hint: "Home physio & Dr. Deekshith",
        prompt: "Do you offer home-visit physiotherapy or Sunday consultations with Dr. Deekshith?",
      },
    ],
  },
  ml: {
    brand: "വെൽകെയർ AI",
    subtitleIdle: "ഫിസിയോ സഹായി",
    subtitleBusy: "തയ്യാറാക്കുന്നു…",
    assistantLabel: "വെൽകെയർ AI",
    newChat: "പുതിയത്",
    newChatAria: "പുതിയ സംഭാഷണം തുടങ്ങുക",
    welcomeKicker: "വെൽകെയർ ഫിസിയോതെറാപ്പി · മലയാളം",
    welcomeTitle: "ഇന്ന് നിങ്ങളെ എങ്ങനെ സഹായിക്കാം?",
    welcomeSub: "ഫിസിയോതെറാപ്പി, വേദന ചികിത്സ, റീഹാബ്, ക്ലിനിക് സമയം, ബുക്കിംഗ് എന്നിവയുമായി ബന്ധപ്പെട്ട ചോദ്യങ്ങൾക്ക് മാത്രമാണ് മറുപടി നൽകുന്നത്.",
    placeholder: "ചോദ്യം ചോദിക്കൂ…",
    thinking: "തയ്യാറാക്കുന്നു…",
    copy: "പകർത്തുക",
    copied: "പകർത്തി",
    regenerate: "വീണ്ടും ശ്രമിക്കുക",
    directions: "വഴി കാണുക ↗",
    book: "അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യുക →",
    call: "റിസപ്ഷനെ വിളിക്കൂ",
    whatsapp: "വാട്സ്ആപ്പ് ക്ലിനിക്",
    starters: [
      {
        label: "കാൽമുട്ട് / നടുവേദന",
        hint: "ചികിത്സകളും റീഹാബ് മാർഗ്ഗങ്ങളും",
        prompt: "തുടർച്ചയായ കാൽമുട്ട് അല്ലെങ്കിൽ നടുവേദനയ്ക്ക് വെൽകെയറിൽ എന്തെല്ലാം ഫിസിയോതെറാപ്പി ചികിത്സകളാണ് ലഭ്യമായത്?",
      },
      {
        label: "ബുക്കിംഗ് & ക്ലിനിക് സമയം",
        hint: "തിങ്കൾ–ശനി & വിലാസം",
        prompt: "ക്ലിനിക്കിന്റെ സമയവും വിലാസവും എന്താണ്? എങ്ങനെ അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യാം?",
      },
      {
        label: "23 ചികിത്സാ രീതികൾ",
        hint: "റോബോട്ടിക് ഗ്ലൗസ്, ഹൈഡ്രോതെറാപ്പി",
        prompt: "വെൽകെയർ ക്ലിനിക്കിൽ ലഭ്യമായ ഫിസിയോതെറാപ്പി ചികിത്സകളും ഉപകരണങ്ങളും വിശദീകരിക്കാമോ?",
      },
      {
        label: "ഹോം വിസിറ്റ് & ഞായർ കെയർ",
        hint: "വീട്ടിലെ ചികിത്സ & ഡോ. ദീക്ഷിത്",
        prompt: "വീടുകളിലെ ഫിസിയോതെറാപ്പി സേവനത്തെക്കുറിച്ചും ഡോ. ദീക്ഷിത് ഷെട്ടിയുടെ ഞായറാഴ്ച കൺസൾട്ടേഷനെക്കുറിച്ചും പറയാമോ?",
      },
    ],
  },
};

const VISIT = {
  en: "Welcare Physiotherapy Clinic is on Kunnummal Road, Kottacherry, Kanhangad. Clinic hours are Monday to Saturday until 6:00 PM; closed on Sunday. Call 096333 36625 to confirm appointment availability.",
  ml: "വെൽകെയർ ഫിസിയോതെറാപ്പി ക്ലിനിക് കാഞ്ഞങ്ങാട് കൊട്ടച്ചേരി കുന്നുമ്മൽ റോഡിലാണ് സ്ഥിതി ചെയ്യുന്നത്. തിങ്കൾ മുതൽ ശനി വരെ വൈകുന്നേരം 6:00 PM വരെയാണ് പ്രവൃത്തി സമയം (ഞായറാഴ്ച അവധി). സമയവും ബുക്കിംഗും ഉറപ്പിക്കാൻ `096333 36625` എന്ന നമ്പറിൽ വിളിക്കാം.",
};

const OFFTOPIC_PATTERN = /only assist with physiotherapy|only answer questions directly related to physiotherapy|cannot assist with|outside physiotherapy|ഫിസിയോതെറാപ്പിയുമായി ബന്ധപ്പെട്ട ചോദ്യങ്ങൾക്ക് മാത്രമാണ്|മറ്റ് വിഷയങ്ങളിൽ മറുപടി/i;

const PHYSIO_OR_CLINIC_TOPIC = /physio|therapy|rehab|pain|ache|stiff|swelling|sprain|strain|fracture|posture|spine|spinal|vertebra|disc|pivd|sciatica|cervical|lumbar|back|neck|knee|shoulder|hip|ankle|heel|elbow|wrist|joint|muscle|ligament|tendon|meniscus|acl|pcl|tkr|arthritis|neuro|stroke|paralysis|nerve|numbness|tingling|balance|vertigo|vestibular|occupational|p[a]?ediatric|geriatric|senior|elderly|child|chiro|dry needling|taping|electrotherapy|ultrasound|hydrotherapy|heat therapy|massage|exercise|stretch|mobility|strength|walk|gait|ergonomic|cramp|frozen|plantar|carpal|deekshith|surgeon|ortho|sunday|hour|time|open|close|locat|address|where|direction|kunnummal|kot?tacherry|kanhangad|welcare|clinic|book|appointment|session|consult|visit|home|fee|cost|price|charge|robotic|glove|വേദന|ഫിസിയോ|തെറാപ്പി|ചികിത്സ|നടു|കാൽമുട്ട്|കഴുത്ത്|തോൾ|സന്ധി|അസ്ഥി|ഞരമ്പ്|സ്ട്രോക്ക്|റീഹാബ്|വ്യായാമം|ഹോം\s*വിസിറ്റ്|ബുക്ക്|അപ്പോയിന്റ്മെന്റ്|സമയം|വിലാസം|ക്ലിനിക്|വെൽകെയർ|ഡോക്ടർ|ദീക്ഷിത്|ഞായർ|വേണം|നീര്|മരവിപ്പ്|ഉളുക്ക്|naduv|vedana|kaal|mutt|kazhuth|chikit/;

const GREETING_ONLY = /^(hi|hello|hey|good morning|good afternoon|good evening|namaste|namaskaram|നമസ്കാരം|ഹലോ|ഹായ്|thanks|thank you|നന്ദി)[!.\s]*$/i;

function getActions(question, answerText = "") {
  if (OFFTOPIC_PATTERN.test(answerText)) return {};
  const q = `${question} ${answerText}`.toLowerCase();
  if (/sunday|surgeon|deekshith|acl|pcl|arthroscop|post-surg|ശസ്ത്രക്രിയ|ദീക്ഷിത്|ഞായർ/.test(q))
    return { service: "Post-Surgical Rehabilitation" };
  if (/stroke|neuro|nerve|spinal cord|glove|vestibular|സ്ട്രോക്ക്|നാഡി|ഗ്ലൗസ്|തലകറക്കം/.test(q))
    return { service: "Neurological & Vestibular Care" };
  if (/child|p[a]?ediatric|senior|geriatric|older|കുട്ടികൾ|മുതിർന്ന|വയോജന/.test(q))
    return { service: "Paediatric / Geriatric Physiotherapy" };
  if (/knee|hip|shoulder|elbow|ankle|heel|arthritis|കാൽമുട്ട്|തോൾ|സന്ധിവാതം|കണങ്കാൽ/.test(q))
    return { service: "Knee, Hip & Shoulder Pain" };
  if (/pain|back|neck|pivd|spine|fracture|വേദന|നടു|കഴുത്ത്|നട്ടെല്ല്/.test(q))
    return { service: "Back & Spine Pain" };
  if (/hydro|massage|manual|heat|dry needling|taping|electro|ഹൈഡ്രോ|മസാജ്|നീഡ്|ടേപ്പിംഗ്/.test(q))
    return { service: "Hydrotherapy / Manual & Heat Therapy" };
  if (/hour|time|locat|direction|where|address|kunnummal|kanhangad|സമയം|വിലാസം|എവിടെ/.test(question.toLowerCase()))
    return { map: true };
  if (/book|appointment|session|consult|service|treatment|ബുക്ക്|അപ്പോയിന്റ്മെന്റ്|ചികിത്സ/.test(question.toLowerCase()))
    return { book: true };
  return {};
}

function getClientFollowUps(question = "", answerText = "", lang = "en") {
  const combined = `${question} ${answerText}`.toLowerCase();
  const isMl = lang === "ml";

  if (OFFTOPIC_PATTERN.test(combined)) {
    return isMl
      ? [
          "കാൽമുട്ട് അല്ലെങ്കിൽ നടുവേദനയ്ക്കുള്ള ചികിത്സകൾ?",
          "ക്ലിനിക്കിന്റെ സമയവും വിലാസവും എന്താണ്?",
        ]
      : [
          "Which treatments help knee or back pain?",
          "What are your clinic hours and address?",
        ];
  }

  if (/sunday|deekshith|surgeon|acl|pcl|tkr|post-surg|fracture|ശസ്ത്രക്രിയ|ദീക്ഷിത്|ഞായർ/.test(combined)) {
    return isMl
      ? [
          "ശസ്ത്രക്രിയയ്ക്ക് ശേഷമുള്ള റീഹാബ് എങ്ങനെയാണ്?",
          "ഞായറാഴ്ച ഡോ. ദീക്ഷിതിന്റെ സമയം എങ്ങനെ അറിയാം?",
        ]
      : [
          "What happens in a post-surgery assessment?",
          "Are home visits available after surgery?",
        ];
  }
  if (/stroke|neuro|glove|vestibular|dizz|balance|സ്ട്രോക്ക്|നാഡി|ഗ്ലൗസ്|തലകറക്കം/.test(combined)) {
    return isMl
      ? [
          "റോബോട്ടിക് ഹാൻഡ് ഗ്ലൗസ് എങ്ങനെയാണ് പ്രവർത്തിക്കുന്നത്?",
          "സ്ട്രോക്ക് ചികിത്സയ്ക്ക് ഹോം വിസിറ്റ് ലഭ്യമാണോ?",
        ]
      : [
          "How do robotic hand gloves support recovery?",
          "Can you arrange home visits for stroke rehab?",
        ];
  }
  if (/home\s*visit|home-visit|home|ഹോം\s*വിസിറ്റ്|വീട്ടിൽ/.test(combined)) {
    return isMl
      ? [
          "വീട്ടിൽ വന്ന് ഏതൊക്കെ ചികിത്സകൾ ചെയ്യാം?",
          "ഹോം വിസിറ്റ് ബുക്ക് ചെയ്യാൻ എന്താണ് ചെയ്യേണ്ടത്?",
        ]
      : [
          "Which treatments can be done at home?",
          "How do I book an evaluation?",
        ];
  }
  if (/hour|time|locat|address|where|kunnummal|direction|സമയം|വിലാസം|എവിടെ/.test(combined)) {
    return isMl
      ? [
          "ആദ്യ സന്ദർശനത്തിൽ എന്തൊക്കെ കരുതണം?",
          "വെൽകെയറിൽ ലഭ്യമായ 23 ചികിത്സകൾ ഏതെല്ലാം?",
        ]
      : [
          "What should I bring to my first visit?",
          "Which 23 treatments do you offer?",
        ];
  }
  return isMl
    ? [
        "എന്റെ വേദനയ്ക്ക് ഏത് ചികിത്സയാണ് നല്ലത്?",
        "ക്ലിനിക്കിന്റെ സമയവും വിലാസവും എന്താണ്?",
      ]
    : [
        "Which treatments fit my symptoms best?",
        "What are your clinic hours and address?",
      ];
}

function replyTo(question, language = "en") {
  const isMl = language === "ml";
  const q = question.trim().toLowerCase();
  let result;

  if (GREETING_ONLY.test(q)) {
    result = isMl
      ? { text: "നമസ്കാരം! വെൽകെയർ ഫിസിയോതെറാപ്പി സഹായിയിലേക്ക് സ്വാഗതം. വേദന ചികിത്സ, റീഹാബ്, വ്യായാമങ്ങൾ, ഹോം വിസിറ്റ്, അല്ലെങ്കിൽ അപ്പോയിന്റ്മെന്റ് എന്നിവയുമായി ബന്ധപ്പെട്ട് ചോദിക്കാവുന്നതാണ്." }
      : { text: "Hello! Welcome to Welcare Physiotherapy Assistant. Feel free to ask about pain care, post-surgical rehab, exercises, home visits, clinic timings, or booking." };
  } else if (!PHYSIO_OR_CLINIC_TOPIC.test(q)) {
    result = isMl
      ? { text: "ക്ഷമിക്കണം, **ഫിസിയോതെറാപ്പിയും വെൽകെയർ ഫിസിയോതെറാപ്പി ക്ലിനിക്കുമായി** ബന്ധപ്പെട്ട ചോദ്യങ്ങൾക്ക് മാത്രമേ എനിക്ക് മറുപടി നൽകാൻ സാധിക്കൂ. സന്ധി/നടുവേദന, റീഹാബ്, ചികിത്സകൾ, അല്ലെങ്കിൽ ക്ലിനിക് ബുക്കിംഗ് എന്നിവയെക്കുറിച്ച് ചോദിക്കാമോ?" }
      : { text: "I can **only assist with physiotherapy and Welcare Physiotherapy Clinic** topics—such as joint, spine, or nerve recovery, rehab exercises, clinic hours, home visits, and appointments. How can I help with your physiotherapy needs?" };
  } else if (/sunday|surgeon|deekshith|acl|pcl|arthroscop|ദീക്ഷിത്|ഞായർ/.test(q)) {
    result = isMl
      ? { text: "**ഡോ. ദീക്ഷിത് ഷെട്ടി കെ.** യുടെ ഞായറാഴ്ച ഓർത്തോപീഡിക് കൺസൾട്ടേഷനും ശസ്ത്രക്രിയാനന്തര പുനരധിവാസ നിർദ്ദേശങ്ങൾക്കും സമയം ഉറപ്പിക്കാൻ റിസപ്ഷനുമായി ബന്ധപ്പെടുക (`096333 36625`).", service: "Post-Surgical Rehabilitation" }
      : { text: "For Sunday orthopaedic consultations with **Dr. Deekshith Shetty K.**, contact reception on `096333 36625` to confirm the next available time.", service: "Post-Surgical Rehabilitation" };
  } else if (/home|ഹോം\s*വിസിറ്റ്|വീട്ടിൽ/.test(q)) {
    result = isMl
      ? { text: "വെൽകെയറിൽ **ഹോം-വിസിറ്റ് ഫിസിയോതെറാപ്പി** ലഭ്യമാണ്. കാഞ്ഞങ്ങാടും സമീപ പ്രദേശങ്ങളിലുമുള്ള ലഭ്യതയും ഫീസും അറിയാൻ റിസപ്ഷനുമായി ബന്ധപ്പെടുക (`096333 36625`)." }
      : { text: "Welcare offers **home-visit physiotherapy**. Contact reception with your locality around Kanhangad to check coverage, fees, and timing." };
  } else if (/hour|time|locat|direction|where|address|open|clos|visit|സമയം|വിലാസം|എവിടെ/.test(q)) {
    result = { text: isMl ? VISIT.ml : VISIT.en, map: true };
  } else if (/fee|cost|price|charge|ഫീസ്|ചെലവ്/.test(q)) {
    result = isMl
      ? { text: "പരിശോധന, ക്ലിനിക് ചികിത്സ, അല്ലെങ്കിൽ ഹോം വിസിറ്റ് ഫീസ് വിവരങ്ങൾക്കായി താഴെയുള്ള ഫോൺ (`096333 36625`) അല്ലെങ്കിൽ വാട്സ്ആപ്പ് വഴി റിസപ്ഷനുമായി ബന്ധപ്പെടാം." }
      : { text: "Reception can confirm fees for your assessment, clinic sessions, or home visit. Call or WhatsApp `096333 36625` below." };
  } else if (/stroke|neuro|nerve|spinal cord|glove|vestibular|സ്ട്രോക്ക്|നാഡി|ഗ്ലൗസ്|തലകറക്കം/.test(q)) {
    result = isMl
      ? { text: "ഞങ്ങളുടെ **ന്യൂറോളജിക്കൽ & വെസ്റ്റിബുലാർ റീഹാബിലിറ്റേഷനിൽ** സ്ട്രോക്ക് ചികിത്സ, റോബോട്ടിക് ഹാൻഡ് ഗ്ലൗസ്, ബാലൻസ് പരിശീലനം, ഒക്യുപേഷണൽ തെറാപ്പി എന്നിവ ഉൾപ്പെടുന്നു.", service: "Neurological & Vestibular Care" }
      : { text: "Our **neurological & vestibular rehabilitation** includes stroke recovery, robotic hand gloves, balance training, and occupational therapy.", service: "Neurological & Vestibular Care" };
  } else if (/child|p[a]?ediatric|senior|geriatric|older|കുട്ടികൾ|മുതിർന്ന|വയോജന/.test(q)) {
    result = isMl
      ? { text: "കുട്ടികൾക്കും മുതിർന്നവർക്കും പ്രായത്തിനനുസരിച്ചുള്ള പ്രത്യേക ഫിസിയോതെറാപ്പി (**പീഡിയാട്രിക് & ജെറിയാട്രിക് കെയർ**) വെൽകെയറിൽ ലഭ്യമാണ്.", service: "Paediatric / Geriatric Physiotherapy" }
      : { text: "We offer age-specific physiotherapy for **children and older adults**, supporting mobility, balance, and daily function.", service: "Paediatric / Geriatric Physiotherapy" };
  } else if (/knee|hip|shoulder|elbow|ankle|heel|arthritis|കാൽമുട്ട്|തോൾ|സന്ധിവാതം|കണങ്കാൽ/.test(q)) {
    result = isMl
      ? { text: "**കാൽമുട്ട്, ഇടുപ്പ്, തോൾ, മറ്റ് സന്ധി വേദനകൾ**, സന്ധിവാതം (Arthritis) എന്നിവയ്ക്ക് ശാസ്ത്രീയമായ ഫിസിയോതെറാപ്പിയും വേദന ശമന ചികിത്സകളും ക്ലിനിക്കിൽ ലഭ്യമാണ്.", service: "Knee, Hip & Shoulder Pain" }
      : { text: "The clinic provides targeted rehabilitation and pain relief for **knee, hip, shoulder, and joint conditions**, including arthritis.", service: "Knee, Hip & Shoulder Pain" };
  } else if (/pain|back|neck|pivd|fracture|spine|വേദന|നടു|കഴുത്ത്|നട്ടെല്ല്/.test(q)) {
    result = isMl
      ? { text: "**നടുവേദന, കഴുത്തുവേദന, ഡിസ്ക് പ്രശ്നങ്ങൾ (PIVD), ഒടിവുകൾക്ക് ശേഷമുള്ള ചികിത്സ** എന്നിവയ്ക്ക് വിശദമായ ഫിസിയോതെറാപ്പി പരിശോധനയും ചികിത്സയും വെൽകെയറിൽ ലഭ്യമാണ്.", service: "Back & Spine Pain" }
      : { text: "Welcare provides thorough evaluations for **spine, back, and neck pain** (including PIVD and post-fracture care).", service: "Back & Spine Pain" };
  } else if (/service|treatment|hydro|massage|needle|taping|exercise|manual|heat|ചികിത്സ|വ്യായാമം/.test(q)) {
    result = isMl
      ? { text: "ഞങ്ങളുടെ **23 ചികിത്സാ രീതികളിൽ** ഗൈഡഡ് എക്സർസൈസ്, മാനുവൽ തെറാപ്പി, ഡ്രൈ നീഡ്ലിംഗ്, ടേപ്പിംഗ്, ഇലക്ട്രോതെറാപ്പി, അൾട്രാസൗണ്ട്, കൈറോപ്രാക്റ്റിക് കെയർ, ഹൈഡ്രോതെറാപ്പി എന്നിവ ഉൾപ്പെടുന്നു.", book: true }
      : { text: "Our **23 clinical modalities** include guided exercise, manual therapy, dry needling, therapeutic taping, electrotherapy, ultrasound, chiropractic care, and hydrotherapy.", book: true };
  } else if (/book|appointment|session|consult|ബുക്ക്|അപ്പോയിന്റ്മെന്റ്/.test(q)) {
    result = isMl
      ? { text: "താഴെയുള്ള **അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യുക** ബട്ടൺ ഉപയോഗിക്കുകയോ, ഏറ്റവും അടുത്ത സമയം ഉറപ്പിക്കാൻ `096333 36625` എന്ന നമ്പറിൽ വിളിക്കുകയോ ചെയ്യാം.", book: true }
      : { text: "Use the **Request appointment** button below or contact reception directly on `096333 36625` for the earliest slot.", book: true };
  } else {
    result = isMl
      ? { text: "ഫിസിയോതെറാപ്പി ചികിത്സകൾ, സന്ധി/നടുവേദന, പുനരധിവാസ വ്യായാമങ്ങൾ, ഹോം വിസിറ്റ്, ബുക്കിംഗ് എന്നിവയിൽ സഹായിക്കാം. കൂടുതൽ വിവരങ്ങൾക്ക് `096333 36625` എന്ന നമ്പറിൽ ബന്ധപ്പെടാം." }
      : { text: "I can help with physiotherapy treatments, rehab guidance, directions, and appointment requests. Call or WhatsApp reception on `096333 36625` for personal scheduling." };
  }

  return {
    ...result,
    followUps: getClientFollowUps(question, result.text, language),
  };
}

function renderInlineMarkdown(line, keyPrefix) {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = String(line || "").split(tokenRegex);
  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return <code key={key}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

function ChatMarkdown({ text, streaming }) {
  const lines = String(text || "").replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (!trimmed) {
      i += 1;
      continue;
    }

    if (/^#{1,4}\s+/.test(trimmed)) {
      const heading = trimmed.replace(/^#{1,4}\s+/, "");
      blocks.push(
        <p key={`h-${i}`} className="chat-md-heading">
          {renderInlineMarkdown(heading, `h-${i}`)}
        </p>
      );
      i += 1;
      continue;
    }

    if (/^[-*•]\s+/.test(trimmed)) {
      const items = [];
      const start = i;
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${start}`} className="chat-md-list">
          {items.map((item, idx) => (
            <li key={`uli-${start}-${idx}`}>{renderInlineMarkdown(item, `uli-${start}-${idx}`)}</li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items = [];
      const start = i;
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+[.)]\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${start}`} className="chat-md-list is-ordered">
          {items.map((item, idx) => (
            <li key={`oli-${start}-${idx}`}>{renderInlineMarkdown(item, `oli-${start}-${idx}`)}</li>
          ))}
        </ol>
      );
      continue;
    }

    const paraLines = [];
    const start = i;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^#{1,4}\s+/.test(lines[i].trim()) &&
      !/^[-*•]\s+/.test(lines[i].trim()) &&
      !/^\d+[.)]\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push(
      <p key={`p-${start}`}>
        {renderInlineMarkdown(paraLines.join(" "), `p-${start}`)}
      </p>
    );
  }

  return (
    <div className={`chat-md${streaming ? " is-streaming" : ""}`}>
      {blocks}
      {streaming && <span className="chat-stream-caret" aria-hidden="true" />}
    </div>
  );
}

function loadSavedMessages() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.text === "string" && m.text.trim())
      .map((m, idx) => ({ ...m, id: m.id || `saved-${idx}`, streaming: false }));
  } catch {
    return [];
  }
}

function loadSavedLanguage(initialMessages) {
  try {
    const saved = window.sessionStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "en" || saved === "ml") return saved;
  } catch {
    // Ignore storage access errors.
  }
  return initialMessages.length > 0 ? "en" : null;
}

export default function WelcareChatAssistant({ onBookService }) {
  const [messages, setMessages] = useState(loadSavedMessages);
  const [language, setLanguage] = useState(() => loadSavedLanguage(loadSavedMessages()));
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const dialog = useRef(null);
  const feed = useRef(null);
  const composerRef = useRef(null);
  const abortRef = useRef(null);
  const shouldStickToBottom = useRef(true);
  const msgCounter = useRef(messages.length + 1);

  const activeLang = language === "ml" ? "ml" : "en";
  const ui = COPY[activeLang];
  const needsLanguagePick = language === null && messages.length === 0;
  const nextId = () => `msg-${Date.now()}-${msgCounter.current++}`;
  const close = () => dialog.current?.close();

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  useEffect(() => {
    try {
      const completed = messages.filter((m) => !m.streaming && m.text.trim());
      if (completed.length) {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(completed.slice(-24)));
      } else {
        window.sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota or privacy-mode errors.
    }
  }, [messages]);

  useEffect(() => {
    try {
      if (language === "en" || language === "ml") {
        window.sessionStorage.setItem(LANG_STORAGE_KEY, language);
      } else {
        window.sessionStorage.removeItem(LANG_STORAGE_KEY);
      }
    } catch {
      // Ignore storage access errors.
    }
  }, [language]);

  useEffect(() => {
    if (!open) return;
    const panel = dialog.current;
    const view = window.visualViewport;
    function fit() {
      const visibleHeight = view?.height ?? innerHeight;
      const keyboardGap = Math.max(0, innerHeight - visibleHeight - (view?.offsetTop ?? 0));
      panel.style.setProperty("--visible-height", visibleHeight + "px");
      panel.style.setProperty("--keyboard-gap", keyboardGap + "px");
    }
    fit();
    window.addEventListener("resize", fit);
    view?.addEventListener("resize", fit);
    view?.addEventListener("scroll", fit);
    return () => {
      window.removeEventListener("resize", fit);
      view?.removeEventListener("resize", fit);
      view?.removeEventListener("scroll", fit);
    };
  }, [open]);

  useEffect(() => {
    const el = feed.current;
    if (!open || !el || !shouldStickToBottom.current) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, pending, open, language]);

  useEffect(() => {
    const el = composerRef.current;
    if (!el) return;
    el.style.height = "auto";
    const nextHeight = Math.min(el.scrollHeight, 108);
    el.style.height = `${nextHeight}px`;
    el.style.overflowY = el.scrollHeight > 108 ? "auto" : "hidden";
  }, [input, open, language]);

  function handleFeedScroll() {
    const el = feed.current;
    if (!el) return;
    shouldStickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 96;
  }

  function selectLanguage(nextLang) {
    setLanguage(nextLang);
    shouldStickToBottom.current = true;
  }

  function stopGenerating() {
    abortRef.current?.abort();
  }

  function startNewChat() {
    abortRef.current?.abort();
    abortRef.current = null;
    setPending(false);
    setMessages([]);
    setLanguage(null);
    setInput("");
    setCopiedId(null);
    shouldStickToBottom.current = true;
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
      window.sessionStorage.removeItem(LANG_STORAGE_KEY);
    } catch {
      // Ignore storage access errors.
    }
  }

  async function copyMessage(id, text) {
    try {
      await navigator.clipboard?.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1800);
    } catch {
      // Clipboard blocked or unavailable.
    }
  }

  function applyMessageDelta(targetId, chunk) {
    setMessages((prev) =>
      prev.map((m) => (m.id === targetId ? { ...m, text: `${m.text}${chunk}`, streaming: true } : m))
    );
  }

  function finalizeAssistantMessage(targetId, questionText, reqLang, { model, followUps } = {}) {
    setMessages((prev) =>
      prev
        .map((m) => {
          if (m.id !== targetId) return m;
          const finalText = m.text.trim();
          if (!finalText) return null;
          const actions = getActions(questionText, finalText);
          return {
            ...m,
            text: finalText,
            streaming: false,
            lang: reqLang,
            model: model || m.model,
            followUps: Array.isArray(followUps) && followUps.length ? followUps : getClientFollowUps(questionText, finalText, reqLang),
            ...actions,
          };
        })
        .filter(Boolean)
    );
  }

  async function runAssistantRequest(questionText, historySnapshot, reqLang) {
    const assistantId = nextId();
    let receivedAnyToken = false;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setPending(true);
    shouldStickToBottom.current = true;

    try {
      const res = await fetch(`${import.meta.env.BASE_URL}api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream, application/json",
        },
        body: JSON.stringify({ question: questionText, history: historySnapshot, language: reqLang, stream: true }),
        signal: controller.signal,
      });

      const contentType = res.headers.get("content-type") || "";

      if (res.ok && contentType.includes("text/event-stream") && res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let streamModel = "";
        let streamFollowUps = null;
        let streamError = "";

        const handleSseLine = (rawLine) => {
          const line = rawLine.trim();
          if (!line.startsWith("data:")) return;
          const rawJson = line.slice(5).trim();
          if (!rawJson) return;
          let evt;
          try {
            evt = JSON.parse(rawJson);
          } catch {
            return;
          }

          if (evt.type === "start" && evt.model) {
            streamModel = evt.model;
          } else if (evt.type === "delta" && evt.text) {
            if (!receivedAnyToken) {
              receivedAnyToken = true;
              setMessages((prev) => [
                ...prev,
                { id: assistantId, role: "assistant", text: evt.text, lang: reqLang, streaming: true, model: streamModel },
              ]);
            } else {
              applyMessageDelta(assistantId, evt.text);
            }
          } else if (evt.type === "done") {
            streamModel = evt.model || streamModel;
            streamFollowUps = evt.followUps || null;
          } else if (evt.type === "error") {
            streamError = evt.error || "Stream failed";
          }
        };

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let nl;
          while ((nl = buffer.indexOf("\n")) !== -1) {
            const line = buffer.slice(0, nl);
            buffer = buffer.slice(nl + 1);
            handleSseLine(line);
          }
        }
        buffer += decoder.decode();
        if (buffer.trim()) {
          for (const rem of buffer.split(/\r?\n/)) {
            handleSseLine(rem);
          }
        }

        if (receivedAnyToken) {
          finalizeAssistantMessage(assistantId, questionText, reqLang, {
            model: streamModel,
            followUps: streamFollowUps,
          });
          return;
        }
        throw new Error(streamError || "Assistant stream returned no content");
      }

      const data = await res.json().catch(() => null);
      if (res.ok && data?.text) {
        const actions = getActions(questionText, data.text);
        setMessages((prev) => [
          ...prev,
          {
            id: assistantId,
            role: "assistant",
            text: data.text,
            lang: reqLang,
            model: data.model,
            followUps: data.followUps || getClientFollowUps(questionText, data.text, reqLang),
            ...actions,
          },
        ]);
        return;
      }
      throw new Error(data?.error || "Assistant unavailable");
    } catch (err) {
      if (err?.name === "AbortError") {
        if (receivedAnyToken) {
          finalizeAssistantMessage(assistantId, questionText, reqLang);
        }
        return;
      }
      if (!receivedAnyToken) {
        setMessages((prev) => [
          ...prev,
          { id: assistantId, role: "assistant", lang: reqLang, ...replyTo(questionText, reqLang) },
        ]);
      } else {
        finalizeAssistantMessage(assistantId, questionText, reqLang);
      }
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setPending(false);
      }
    }
  }

  async function send(question, forcedLang) {
    const text = question.trim();
    if (!text || pending) return;

    const reqLang = forcedLang || activeLang;
    if (language === null) setLanguage(reqLang);

    const historySnapshot = messages
      .filter((m) => !m.streaming && m.text.trim())
      .slice(-20)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, { id: nextId(), role: "user", text }]);
    setInput("");
    await runAssistantRequest(text, historySnapshot, reqLang);
  }

  async function regenerateLatest() {
    if (pending || messages.length < 2) return;
    const lastMsg = messages[messages.length - 1];
    const prevUser = [...messages].reverse().find((m) => m.role === "user");
    if (!lastMsg || lastMsg.role !== "assistant" || !prevUser) return;

    const trimmed = messages.slice(0, -1);
    const prevUserIndex = trimmed.map((m) => m.id).lastIndexOf(prevUser.id);
    const historySnapshot = trimmed
      .slice(0, Math.max(0, prevUserIndex))
      .filter((m) => !m.streaming && m.text.trim())
      .slice(-20)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages(trimmed);
    await runAssistantRequest(prevUser.text, historySnapshot, activeLang);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent?.isComposing) {
      e.preventDefault();
      if (!pending && input.trim()) {
        send(input);
      }
    }
  }

  function book(service) {
    close();
    if (onBookService) onBookService(service);
    else document.getElementById("visit")?.scrollIntoView();
  }

  const isWaitingFirstToken = pending && (messages.length === 0 || !messages[messages.length - 1]?.streaming);
  const lastIndex = messages.length - 1;

  return (
    <div className="clinic-chat" data-lang={activeLang}>
      <button
        className="chat-launch"
        type="button"
        aria-label="Open Welcare physiotherapist assistant"
        title="Chat with Welcare AI"
        aria-haspopup="dialog"
        aria-controls="clinic-chat-dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current.showModal();
          setOpen(true);
        }}
      >
        <span className="chat-bubble" aria-hidden="true">Hi!</span>
        <Suspense fallback={<span className="chat-character-stage" data-fallback="true" aria-hidden="true" />}>
          <PhysiotherapistAvatar />
        </Suspense>
      </button>

      <dialog
        id="clinic-chat-dialog"
        ref={dialog}
        className={`chat-panel${expanded ? " is-expanded" : ""}`}
        aria-labelledby="clinic-chat-title"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) {
            const b = dialog.current.getBoundingClientRect();
            if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) close();
          }
        }}
      >
        <header className="chat-head">
          <Suspense fallback={<span className="chat-head-avatar" data-fallback="true" aria-hidden="true" />}>
            <PhysiotherapistAvatar variant="badge" />
          </Suspense>
          <div className="chat-head-copy">
            <h2 id="clinic-chat-title">{needsLanguagePick ? "Welcare AI" : ui.brand}</h2>
            <p className="chat-head-sub">
              <i className={`chat-live-dot${pending ? " is-busy" : ""}`} aria-hidden="true" />
              <span>
                {needsLanguagePick
                  ? "Select English or മലയാളം"
                  : pending
                    ? ui.subtitleBusy
                    : ui.subtitleIdle}
              </span>
            </p>
          </div>
          <div className="chat-head-actions">
            {!needsLanguagePick && (
              <div className="chat-lang-switch" role="group" aria-label="Chat language">
                <button
                  type="button"
                  className={activeLang === "en" ? "is-active" : ""}
                  onClick={() => selectLanguage("en")}
                  aria-pressed={activeLang === "en"}
                >
                  EN
                </button>
                <button
                  type="button"
                  className={activeLang === "ml" ? "is-active" : ""}
                  onClick={() => selectLanguage("ml")}
                  aria-pressed={activeLang === "ml"}
                >
                  മല
                </button>
              </div>
            )}
            {(messages.length > 0 || pending || !needsLanguagePick) && (
              <button
                type="button"
                className="chat-head-btn chat-new-btn"
                onClick={startNewChat}
                aria-label={ui.newChatAria}
                title={ui.newChat}
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            )}
            <button
              type="button"
              className="chat-head-btn chat-expand-btn"
              onClick={() => setExpanded((v) => !v)}
              aria-label={expanded ? "Compact chat window" : "Expand chat window"}
              aria-pressed={expanded}
              title={expanded ? "Compact size" : "Expand"}
            >
              {expanded ? (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M10 14l-7 7" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              )}
            </button>
            <button type="button" className="chat-close" aria-label="Close clinic chat" onClick={close} autoFocus>
              ×
            </button>
          </div>
        </header>

        <div className="chat-feed" ref={feed} onScroll={handleFeedScroll}>
          {needsLanguagePick && (
            <div className="chat-lang-gate" role="region" aria-label="Select chat language">
              <div className="chat-welcome">
                <div className="chat-welcome-kicker">
                  <span className="chat-spark" aria-hidden="true">✦</span>
                  <span>Welcare Physiotherapy · Language</span>
                </div>
                <h3>Select your language / നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക</h3>
                <p>
                  This assistant answers only <strong>physiotherapy &amp; Welcare Clinic</strong> questions. Choose your preferred language to continue.
                </p>
              </div>
              <div className="chat-lang-options">
                <button type="button" className="chat-lang-card" data-lang-choice="en" onClick={() => selectLanguage("en")}>
                  <span className="chat-lang-badge">EN</span>
                  <div>
                    <strong>English</strong>
                    <span>Pain care, rehab &amp; clinic info</span>
                  </div>
                </button>
                <button type="button" className="chat-lang-card" data-lang-choice="ml" onClick={() => selectLanguage("ml")}>
                  <span className="chat-lang-badge">മല</span>
                  <div>
                    <strong>മലയാളം</strong>
                    <span>വേദന, ചികിത്സ &amp; ബുക്കിംഗ്</span>
                  </div>
                </button>
              </div>
            </div>
          )}

          {!needsLanguagePick && messages.length === 0 && !pending && (
            <>
              <div className="chat-welcome">
                <div className="chat-welcome-kicker">
                  <span className="chat-spark" aria-hidden="true">✦</span>
                  <span>{ui.welcomeKicker}</span>
                </div>
                <h3>{ui.welcomeTitle}</h3>
                <p>{ui.welcomeSub}</p>
              </div>
              <div className="chat-topics">
                {ui.starters.map((item) => (
                  <button type="button" key={item.label} onClick={() => send(item.prompt)}>
                    <strong>{item.label}</strong>
                    <span>{item.hint}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {(messages.length > 0 || pending) && (
            <div role="log" aria-label="Clinic conversation" aria-relevant="additions text">
              {messages.map((m, idx) => {
                const msgLang = m.lang || activeLang;
                const mCopy = COPY[msgLang] || ui;
                const isLatestAssistant = m.role === "assistant" && idx === lastIndex && !m.streaming && !pending;
                return (
                  <div key={m.id || idx} className={`chat-message ${m.role}${m.streaming ? " is-streaming" : ""}`}>
                    {m.role === "assistant" && (
                      <div className="chat-msg-head">
                        <span className="chat-message-label">
                          <span className="chat-spark" aria-hidden="true">✦</span>
                          <span>{mCopy.assistantLabel}</span>
                        </span>
                      </div>
                    )}

                    {m.role === "assistant" ? (
                      <ChatMarkdown text={m.text} streaming={Boolean(m.streaming)} />
                    ) : (
                      <p className="chat-user-text">{m.text}</p>
                    )}

                    {m.role === "assistant" && !m.streaming && (
                      <>
                        {(m.map || m.book || m.service) && (
                          <div className="chat-cta-row">
                            {m.map && (
                              <a className="chat-cta-pill" href={MAP} target="_blank" rel="noreferrer">
                                {mCopy.directions}
                              </a>
                            )}
                            {(m.book || m.service) && (
                              <button type="button" className="chat-cta-pill is-primary" onClick={() => book(m.service)}>
                                {mCopy.book}
                              </button>
                            )}
                          </div>
                        )}

                        <div className="chat-msg-tools">
                          <button
                            type="button"
                            className={`chat-tool-btn${copiedId === m.id ? " is-copied" : ""}`}
                            onClick={() => copyMessage(m.id, m.text)}
                            aria-label="Copy response"
                          >
                            {copiedId === m.id ? (
                              <>
                                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M20 6 9 17l-5-5" />
                                </svg>
                                <span>{mCopy.copied}</span>
                              </>
                            ) : (
                              <>
                                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <rect x="9" y="9" width="13" height="13" rx="2" />
                                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                </svg>
                                <span>{mCopy.copy}</span>
                              </>
                            )}
                          </button>

                          {isLatestAssistant && (
                            <button
                              type="button"
                              className="chat-tool-btn"
                              onClick={regenerateLatest}
                              aria-label="Regenerate response"
                            >
                              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M3 12a9 9 0 0 1 15.3-6.3L21 8" />
                                <path d="M21 3v5h-5" />
                                <path d="M21 12a9 9 0 0 1-15.3 6.3L3 16" />
                                <path d="M3 21v-5h5" />
                              </svg>
                              <span>{mCopy.regenerate}</span>
                            </button>
                          )}
                        </div>

                        {isLatestAssistant && Array.isArray(m.followUps) && m.followUps.length > 0 && (
                          <div className="chat-followups" aria-label="Suggested follow-up questions">
                            {m.followUps.map((q) => (
                              <button type="button" key={q} className="chat-followup-chip" onClick={() => send(q)}>
                                {q}
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}

              {isWaitingFirstToken && (
                <div className="chat-message assistant is-pending" aria-label="Welcare AI is thinking">
                  <div className="chat-msg-head">
                    <span className="chat-message-label">
                      <span className="chat-spark" aria-hidden="true">✦</span>
                      <span>{ui.assistantLabel}</span>
                    </span>
                  </div>
                  <div className="chat-thinking-row">
                    <span className="chat-typing" aria-hidden="true"><i /><i /><i /></span>
                    <span className="chat-thinking-label">{ui.thinking}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <form
          className="chat-compose"
          onSubmit={(e) => {
            e.preventDefault();
            if (needsLanguagePick) return;
            if (pending) stopGenerating();
            else send(input);
          }}
        >
          {needsLanguagePick ? (
            <div className="chat-compose-locked">
              <span>Select English or മലയാളം above to start chatting</span>
            </div>
          ) : (
            <div className="chat-compose-box">
              <textarea
                ref={composerRef}
                rows={1}
                aria-label="Your message"
                placeholder={ui.placeholder}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                maxLength={1600}
              />
              {pending ? (
                <button
                  type="button"
                  className="chat-send-btn is-stop"
                  onClick={stopGenerating}
                  aria-label="Stop generating"
                  title="Stop generating"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="6" width="12" height="12" rx="2.5" />
                  </svg>
                </button>
              ) : (
                <button
                  type="submit"
                  className="chat-send-btn"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  title="Send message"
                >
                  <svg viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
                    <path d="M12 19V5m-6 6 6-6 6 6" />
                  </svg>
                </button>
              )}
            </div>
          )}
        </form>

        <footer className="chat-contact">
          <a href={"tel:" + PHONE}>
            <svg className="chat-contact-phone" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.36 11.36 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.58 1 1 0 0 1-.25 1.01l-2.2 2.2Z"/></svg>
            <span>{needsLanguagePick ? "Call reception" : ui.call}</span>
          </a>
          <a href="https://wa.me/919633336625" target="_blank" rel="noreferrer">
            <svg className="chat-contact-wa" viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.79 13.5L3 21l4.65-1.22A9 9 0 1 0 12 3Z" stroke="#25D366" strokeWidth="1.9" strokeLinejoin="round"/><path d="M9.4 8.9c-.2-.45-.4-.46-.6-.47h-.5c-.18 0-.46.07-.7.33-.24.26-.92.9-.92 2.19s.94 2.54 1.07 2.72c.13.17 1.82 2.9 4.49 3.95 2.22.87 2.67.7 3.15.66.48-.05 1.56-.64 1.78-1.25.22-.62.22-1.14.15-1.25-.06-.11-.24-.18-.5-.31-.26-.13-1.56-.77-1.8-.86-.24-.09-.42-.13-.6.13-.17.26-.68.86-.83 1.03-.15.18-.31.2-.57.07-.26-.13-1.1-.41-2.1-1.3-.78-.7-1.3-1.55-1.45-1.82-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.18.04-.33-.02-.46-.07-.13-.59-1.44-.82-1.97Z" fill="#25D366"/></svg>
            <span>{needsLanguagePick ? "WhatsApp clinic" : ui.whatsapp}</span>
          </a>
        </footer>
      </dialog>
    </div>
  );
}
