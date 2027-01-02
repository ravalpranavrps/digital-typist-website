export const documentLanguages = [
  ['sa','संस्कृत'], ['gu','ગુજરાતી'], ['hi','हिन्दी'], ['en','English']
];
export const languageList = documentLanguages.map(([,name])=>name).join(' · ');
export const business = {name:'Digital Typist',origin:'https://www.digitaltypist.digital',phone:'+918849165907',phoneDisplay:'+91 88491 65907',secondaryPhone:'+919924345007',secondaryDisplay:'+91 99243 45007',email:'digitaltypistim@gmail.com'};
export const services = [
{slug:'thesis-formatting',code:'01',en:['Thesis typing & formatting','We type and format your thesis to match your university’s guidelines.','Chapter hierarchy, margins and spacing','Contents, tables, figures and page numbering','References formatted to the supplied style'],gu:['થીસિસ ટાઇપિંગ અને ફોર્મેટિંગ','તમારી યુનિવર્સિટીની માર્ગદર્શિકા મુજબ થીસિસનું ટાઇપિંગ અને ફોર્મેટિંગ કરીએ છીએ.','અધ્યાયોની ગોઠવણી, માર્જિન અને અંતર','અનુક્રમણિકા, કોષ્ટકો, આકૃતિઓ અને પાનાંના ક્રમાંક','આપેલી શૈલી પ્રમાણે સંદર્ભોની ગોઠવણી']},
{slug:'proposal-support',code:'02',en:['Synopsis & proposal support','Organise your synopsis or research proposal around the sections your institution requires.','Review of the supplied draft and section order','Language, presentation and citation consistency',"Formatting to your institution's supplied template"],gu:['સિનોપ્સિસ અને પ્રપોઝલ સહાય','તમારી સંસ્થાએ સૂચવેલા વિભાગો પ્રમાણે સિનોપ્સિસ કે સંશોધન પ્રસ્તાવ ગોઠવીએ છીએ.','આપેલા ડ્રાફ્ટ અને વિભાગોના ક્રમની સમીક્ષા','ભાષા, રજૂઆત અને સંદર્ભોમાં એકરૂપતા','સંસ્થાના આપેલા નમૂના મુજબ ફોર્મેટિંગ']},
{slug:'research-paper',code:'03',en:['Research paper editing','We edit your research paper for clarity and consistency before journal submission.','Language and presentation review','Tables, figures and reference-list consistency','Formatting to supplied journal instructions'],gu:['રિસર્ચ પેપર સંપાદન','જર્નલમાં મોકલતાં પહેલાં તમારા સંશોધનપત્રની ભાષા અને રજૂઆતમાં સ્પષ્ટતા અને એકરૂપતા લાવીએ છીએ.','ભાષા અને રજૂઆતની સમીક્ષા','કોષ્ટકો, આકૃતિઓ અને સંદર્ભસૂચિમાં એકરૂપતા','આપેલી જર્નલ માર્ગદર્શિકા મુજબ ફોર્મેટિંગ']},
{slug:'proofreading',code:'04',en:['Proofreading & references','We correct language errors and bring citations and references into a consistent style.','Spelling, punctuation and language consistency','Citation and reference presentation','A clear record of agreed editorial changes'],gu:['પ્રૂફરીડિંગ અને સંદર્ભો','લખાણની ભાષાકીય ભૂલો સુધારીએ છીએ અને સંદર્ભોના ઉલ્લેખ તથા સંદર્ભસૂચિમાં એકરૂપતા લાવીએ છીએ.','જોડણી, વિરામચિહ્નો અને ભાષામાં એકરૂપતા','લખાણમાંના ઉલ્લેખો અને સંદર્ભોની રજૂઆત','નક્કી કરેલા સંપાદકીય ફેરફારોની સ્પષ્ટ નોંધ']},
{slug:'book-layout',code:'05',en:['Book typing & page layout','We type your manuscript and arrange chapters and pages for easy reading.','Typing from supplied readable material','Chapter, heading and page-layout consistency','Page numbers and placement of illustrations'],gu:['પુસ્તક ટાઇપિંગ અને પેજ લેઆઉટ','હસ્તપ્રતનું ટાઇપિંગ કરીને વાંચવામાં સરળતા રહે તે રીતે અધ્યાયો અને પાનાં ગોઠવીએ છીએ.','આપેલી વાંચી શકાય તેવી સામગ્રીનું ટાઇપિંગ','અધ્યાય, શીર્ષક અને પાનાંની ગોઠવણીમાં એકરૂપતા','પાનાંના ક્રમાંક અને ચિત્રોની ગોઠવણી']},
{slug:'transcription',code:'06',en:['Research transcription','We turn recorded interviews and lectures into text you can review and annotate.','Interviews, lectures and research recordings','Speaker labels and timestamps when agreed','Unclear passages marked for review'],gu:['રિસર્ચ ટ્રાન્સક્રિપ્શન','રેકોર્ડ કરેલા ઇન્ટરવ્યૂ અને વ્યાખ્યાનને લખાણમાં ફેરવીએ છીએ જેથી તમે તેની સમીક્ષા કરી શકો અને નોંધો ઉમેરી શકો.','ઇન્ટરવ્યૂ, વ્યાખ્યાન અને સંશોધન રેકોર્ડિંગ','સમજૂતી મુજબ વક્તાની ઓળખ અને સમયચિહ્નો','અસ્પષ્ટ ભાગો સમીક્ષા માટે ચિહ્નિત']},
{slug:'manuscript-digitisation',code:'07',en:['Manuscript digitisation','We convert handwritten or scanned pages into editable text while preserving the original wording.','Typing from readable handwritten or scanned pages',`Document languages: ${languageList}`,'Unclear source text marked for author review'],gu:['હસ્તપ્રત ડિજિટાઇઝેશન','મૂળ શબ્દો જાળવીને હસ્તલિખિત કે સ્કૅન કરેલાં પાનાંને સંપાદનયોગ્ય લખાણમાં ફેરવીએ છીએ.','વાંચી શકાય તેવી હસ્તલિખિત કે સ્કૅન કરેલી સામગ્રીનું ટાઇપિંગ',`દસ્તાવેજની ભાષાઓ: ${languageList}`,'અસ્પષ્ટ મૂળ લખાણ લેખકની સમીક્ષા માટે ચિહ્નિત']},
{slug:'data-entry',code:'08',en:['Academic & institutional data entry','We organise academic and institutional records into consistent tables or spreadsheets.','Structured entry from agreed source material','Consistent column names and date formats','Consistency checks and exceptions documented'],gu:['શૈક્ષણિક અને સંસ્થાકીય ડેટા એન્ટ્રી','શૈક્ષણિક અને સંસ્થાકીય રેકોર્ડને કોષ્ટકો કે સ્પ્રેડશીટમાં એકસરખી રીતે ગોઠવીએ છીએ.','નક્કી કરેલી મૂળ સામગ્રીમાંથી સુવ્યવસ્થિત એન્ટ્રી','કૉલમનાં નામ અને તારીખના સ્વરૂપમાં એકરૂપતા','એકરૂપતાની તપાસ અને અપવાદોની નોંધ']}
];
const payment = {
  en: "Payment terms depend on the type, complexity, volume and cost of the work, the deadline and our business relationship with you. We agree with you on any advance, balance and instalments. No fixed advance percentage is required.",
  gu: "કામનો પ્રકાર, જટિલતા, પ્રમાણ, ખર્ચ, સમયમર્યાદા અને તમારી સાથેના વ્યવસાયિક સંબંધ પ્રમાણે ચુકવણીની શરતો નક્કી થાય છે. એડવાન્સ, બાકીની રકમ અને તબક્કાવાર ચુકવણી પરસ્પર સંમતિથી નક્કી કરીએ છીએ. એડવાન્સની કોઈ નિશ્ચિત ટકાવારી ફરજિયાત નથી.",
};
const revisions = {
  en: "We correct errors made by Digital Typist free of charge if you report them within 15 days of the final delivery date. New material, new requirements or changes to earlier instructions cost extra. After 15 days, the cost of corrections depends on the work involved. We agree on additional charges and timing with you.",
  gu: "અંતિમ ડિલિવરીની તારીખથી ૧૫ દિવસમાં તમે Digital Typist તરફથી થયેલી ભૂલોની જાણ કરો તો અમે તે નિઃશુલ્ક સુધારી આપીએ છીએ. નવી સામગ્રી, નવી જરૂરિયાત કે અગાઉની સૂચનાઓમાં ફેરફાર માટે વધારાનો ચાર્જ લાગશે. ૧૫ દિવસ પછી સુધારાનો ખર્ચ કામ પ્રમાણે નક્કી થશે. વધારાનો ખર્ચ અને સમયમર્યાદા પરસ્પર સંમતિથી નક્કી કરીશું.",
};
const cancellation = {
  en: "If you cancel before work starts, we refund the full advance. Once work starts, we deduct the cost of work already done and refund the remaining amount paid. If the work is complete, the full agreed price is payable under the agreed terms.",
  gu: "કામ શરૂ થાય તે પહેલાં તમે ઓર્ડર રદ કરો તો અમે એડવાન્સની સંપૂર્ણ રકમ પરત કરીશું. કામ શરૂ થઈ ગયું હોય તો ચૂકવેલી રકમમાંથી થયેલા કામનો ખર્ચ બાદ કરીને બાકીની રકમ પરત કરીશું. કામ સંપૂર્ણ તૈયાર થઈ ગયું હોય તો સંમત શરતો પ્રમાણે કામની પૂરી રકમ ચૂકવવાની રહેશે.",
};

export const copy = {
en:{
tagline:'Thesis & academic document services',preview:'Preview edition · your existing website is unchanged',nav:['Home','Services','Work samples','Our process','About','Contact'],quote:'Discuss your document',whatsapp:'Chat on WhatsApp',skip:'Skip to content',menu:'Menu',eyebrow:'FOR RESEARCHERS, AUTHORS & INSTITUTIONS',heroA:'Your research.',heroB:'Precisely presented.',heroText:`Thesis typing, formatting and editorial support. Languages: ${languageList}`,explore:'Explore services',sampleLink:'See the difference',languageCaption:'Document preparation in four languages',note:'Your research stays yours. We support its presentation.',servicesKicker:'HOW WE CAN HELP',servicesTitle:'Support for every stage of your document.',servicesText:'Choose a service. We agree on the scope, cost, delivery date and payment terms before work begins.',viewDetails:'View service',allServices:'Explore all services',moreTitle:'Beyond the thesis',moreText:'Document support for authors, interviews, source texts and institutional records.',qualityKicker:'DETAILS MATTER',qualityTitle:'More than a neat page.',quality:[['Consistent structure','Headings, numbering, references and tables that work together.'],['Clear scope','An agreed brief, delivery format and correction policy.'],['Respect for authorship','Your argument, evidence and conclusions remain your own.']],processKicker:'A CLEAR WAY FORWARD',processTitle:'From your first question to the final file.',steps:[['Tell us what you need','Share the service, language, approximate length and required date. No thesis upload is needed for the first enquiry.'],['Agree on the scope','Provide the relevant guidelines and, when appropriate, a small sample. Confirm the scope, price, payment terms and deadline in writing.'],['Prepare and review','We work on the agreed material. You review the draft and share consolidated feedback.'],['Check and deliver','The agreed files are checked and delivered. You remain responsible for final academic review and submission.']],ctaTitle:'Let’s give your document the attention it deserves.',ctaText:'Tell us what you are working on. We will discuss what support fits your document.',footerLine:'Your research. Precisely presented.',footerNote:'Independent document support. No university affiliation or publication guarantee is implied.',footerLinks:['Privacy','Service terms','Academic integrity','Common questions'],rights:'Digital Typist. All rights reserved.',
pageTitles:{services:'Services built around your document.',samples:'See what careful formatting changes.',process:'How we prepare your document',about:'About Digital Typist',contact:'Tell us about your document.',faq:'Frequently asked questions',privacy:'Privacy and cookies',terms:'Terms and conditions',integrity:'Academic integrity'},
pageDescriptions:{services:'Choose the support you need. Each project starts with a review of your material and supplied guidelines.',samples:'Illustrative examples created for this preview. They are not client work, university templates or evidence of a completed project.',process:'A shared understanding of the work comes before a deadline or a price.',about:'Digital Typist supports scholars, authors and institutions with multilingual document preparation.',contact:'Prepare an enquiry and review it before opening WhatsApp. This website does not receive or upload your document.',faq:'Practical answers about the brief, price, delivery, language and revisions.',privacy:'How Digital Typist handles enquiries and confidential files, which cookies we use and how to contact us about privacy.',terms:'Read our payment, revision, cancellation, refund and delivery terms before agreeing to a project.',integrity:'Our role in document preparation and your responsibilities as the author.'},
included:'What this service can include',provide:'What to provide',delivery:'What you receive',cost:'What affects the cost?',limits:'Service limits',serviceCTA:'Discuss this service',backServices:'All services',sampleBefore:'BEFORE · ILLUSTRATIVE',sampleAfter:'AFTER · ILLUSTRATIVE',sampleMessy:'CHAPTER 1   introduction\n1.1 Background\nDifferent heading styles. Uneven spacing.\nTable 1 ...\nReferences in mixed formats.',sampleClean:['CHAPTER 1','Introduction','1.1  Background of the study','A consistent heading hierarchy, measured spacing and readable text.','Table 1.1 · Clearly labelled table','References · One agreed style'],sampleCaption:'Demonstration only. No client data or research is shown.',sampleChecks:['Consistent heading levels','Readable paragraph spacing','Clear captions and numbering','One agreed reference style'],aboutText:'Pranav Raval founded Digital Typist to help researchers and authors prepare their work through typing, formatting, proofreading and digitisation.',aboutHeading:'You retain authorship of your work.',aboutBody:'We work from material and instructions supplied by you. We flag unclear content and discuss the boundaries of the work before starting. Neither our name nor our service implies a university endorsement.',
faqItems:[
  [
    "How is the price decided?",
    "The quote depends on the service, language, length, source readability, tables, references and deadline. There is no automatic final price on this website."
  ],
  [
    "How long will it take?",
    "The delivery date is confirmed after reviewing the material and current capacity. Tell us when you need the file."
  ],
  [
    "Which files will I receive?",
    "The quote specifies the deliverables. For document preparation this may include editable Word and PDF files. Spreadsheet and transcription outputs depend on the brief."
  ],
  [
    "Are revisions included?",
    revisions.en
  ],
  [
    "Can you guarantee university or journal acceptance?",
    "No. Formatting and editing do not determine academic approval, publication or a degree."
  ],
  [
    "Is a fixed advance required?",
    payment.en
  ],
  [
    "Must I upload my full thesis here?",
    "No. This preview has no upload facility. Start with the basic requirements and agree an appropriate channel before sharing unpublished or personal material."
  ],
  [
    "Do you write the research for me?",
    "No. The service is document and editorial support for your own research. We do not invent findings, data, citations or another author’s work."
  ],
  [
    "What happens if I cancel?",
    cancellation.en
  ]
],
form:{name:'Your name (optional)',service:'Service needed',language:'Document language',length:'Approximate pages or audio minutes (optional)',deadline:'When do you need the work? (optional)',message:'Brief requirement (optional)',messageHint:'Do not include unpublished research, identity documents or confidential data.',prepare:'Prepare my enquiry',notice:'You can review the message before opening WhatsApp.',consent:'I understand that I need to send the prepared message myself in WhatsApp.',review:'Review your enquiry',reviewText:'No message has been sent. Continue to WhatsApp to review and send it yourself.',open:'Open WhatsApp with this message',fallback:'Prefer email or a call?',select:'Choose a service',dateError:'Please choose today or a future date.'},contactDirect:'Contact directly',primary:'Primary phone / WhatsApp',secondary:'Alternate phone',email:'Email',contactPrivacy:'Avoid sending confidential files until the work and handling arrangements are agreed.',policyDraft:'PREVIEW DRAFT · OWNER APPROVAL REQUIRED BEFORE LAUNCH',
privacy: [
  ["Personal information", "We use only the personal information needed to respond to business enquiries and provide services. We do not sell your personal information."],
  ["How the enquiry form works", "The form prepares a message on your device. It does not submit your entries to our server or upload files. Opening the WhatsApp link passes the prepared text to WhatsApp. You decide whether to send it."],
  ["Confidential documents", "We keep your documents confidential and follow applicable laws and privacy requirements. We do not use your documents for promotion or unrelated purposes without your permission."],
  ["Your copies after delivery", "After final delivery, you are responsible for keeping your files safe. We cannot guarantee that older files will be available again."],
  ["Cookies and technical logs today", "This website does not currently run analytics or set analytics cookies. The hosting provider may process technical logs of page requests. WhatsApp, Google and other external services apply their own privacy policies."],
  ["Possible future analytics", "In future we may analyse visit counts, approximate regions, device types and referral sources to assess promotion on Instagram, Facebook and other channels. We will obtain consent where required. We will not send personal information or confidential document content to analytics services."],
  ["Privacy enquiries", "For privacy or document handling questions, email us at the address below."]
],
terms: [
  ["Before work begins", "An enquiry is not an order. We agree on the work, price, files and delivery date with you and explain the payment terms before starting."],
  ["Payment", payment.en],
  ["Corrections and revisions", revisions.en],
  ["Cancellation and refunds", cancellation.en],
  ["Incomplete work and your rights", "If Digital Typist cannot complete the work, we refund the amount paid for the work left undone. We resolve exceptional situations by mutual agreement. Your rights under applicable law remain unaffected."],
  ["Deadlines and urgent work", "We agree on a deadline with you based on the type and volume of work. We accept urgent requests when time and capacity allow. An extra charge may apply. Late materials from you may change the delivery date. If an unavoidable delay occurs, we notify you and agree on a new date."],
  ["File formats and delivery", "We deliver files in Word, PDF or another format agreed in advance via WhatsApp, email, Google Drive or another channel we agree on together."]
],
integrity: [
  ["Document and editorial support", "We provide typing, formatting, proofreading and editorial support for theses, research papers and other documents. We help prepare your document in line with your institution’s guidelines."],
  ["Research and authorship", "The original research and authorship remain yours. We do not conceal authorship or fabricate research, data or references. Follow your institution’s rules on attribution and disclosure of assistance."],
  ["Academic decisions", "We cannot guarantee thesis approval, a degree, marks or publication of a research paper."],
  ["Final review and submission", "You are responsible for the final academic review and submission of your document."]
],
homeFaq:'Questions, answered.',readFaq:'Read all questions',langSwitch:'ગુજરાતી',currentLanguage:'English',docLabel:'ILLUSTRATIVE DOCUMENT',docTitle:'A well-presented thesis.',docSub:'Structure. Clarity. Consistency.',docChapter:'CHAPTER 01',docHeading:'Introduction',docStatus:'Care in every detail',docFooter:'Your ideas. Your authorship.'
},
gu:{
tagline:'થીસિસ અને શૈક્ષણિક દસ્તાવેજ સેવાઓ',preview:'પરીક્ષણ આવૃત્તિ · તમારી હાલની વેબસાઇટ યથાવત્ છે',nav:['મુખ્ય પેજ','સેવાઓ','કામના નમૂના','કાર્યપ્રક્રિયા','અમારા વિશે','સંપર્ક'],quote:'તમારા દસ્તાવેજ વિશે વાત કરો',whatsapp:'WhatsApp પર વાત કરો',skip:'મુખ્ય લખાણ પર જાઓ',menu:'મેનુ',eyebrow:'સંશોધનાર્થીઓ, લેખકો અને સંસ્થાઓ માટે',heroA:'તમારું સંશોધન.',heroB:'ચોકસાઈભરી રજૂઆત.',heroText:`થીસિસ ટાઇપિંગ, ફોર્મેટિંગ અને સંપાદકીય સહાય. ભાષાઓ: ${languageList}`,explore:'સેવાઓ જુઓ',sampleLink:'ફેરફાર જુઓ',languageCaption:'ચાર ભાષાઓમાં દસ્તાવેજની તૈયારી',note:'સંશોધન તમારું જ રહે છે. અમે તેની રજૂઆતમાં સહાય કરીએ છીએ.',servicesKicker:'અમે કેવી રીતે મદદ કરીએ?',servicesTitle:'તમારા દસ્તાવેજના દરેક તબક્કે સહાય.',servicesText:'તમને જરૂરી સેવા પસંદ કરો. કામ શરૂ કરતાં પહેલાં કામનો વ્યાપ, ખર્ચ, ફાઇલ આપવાની તારીખ અને ચુકવણીની શરતો નક્કી કરીએ છીએ.',viewDetails:'સેવાની વિગત',allServices:'બધી સેવાઓ જુઓ',moreTitle:'થીસિસ ઉપરાંત',moreText:'લેખકો, ઇન્ટરવ્યૂ, મૂળ લખાણ અને સંસ્થાકીય રેકોર્ડ માટે દસ્તાવેજ સહાય.',qualityKicker:'નાની વિગતો પણ મહત્ત્વની છે',qualityTitle:'માત્ર સુંદર પાનું નહીં.',quality:[['સુસંગત ગોઠવણી','શીર્ષકો, ક્રમાંક, સંદર્ભો અને કોષ્ટકોમાં એકરૂપતા.'],['કામની સ્પષ્ટ સીમા','નક્કી કરેલી જરૂરિયાત, ફાઇલનું સ્વરૂપ અને સુધારાની જોગવાઈ.'],['લેખકત્વનો આદર','તમારી દલીલ, પુરાવા અને તારણો તમારાં જ રહે છે.']],processKicker:'સ્પષ્ટ કાર્યપ્રક્રિયા',processTitle:'પ્રથમ પૂછપરછથી અંતિમ ફાઇલ સુધી.',steps:[['તમારી જરૂરિયાત જણાવો','સેવા, ભાષા, અંદાજિત લંબાઈ અને જરૂરી તારીખ જણાવો. પ્રથમ પૂછપરછ માટે સંપૂર્ણ થીસિસ મોકલવી જરૂરી નથી.'],['કામની વિગતો નક્કી કરીએ','માર્ગદર્શિકા અને યોગ્ય હોય ત્યારે નાનો નમૂનો આપો. કામનો વ્યાપ, કિંમત, ચુકવણીની શરતો અને સમયમર્યાદા લેખિતમાં નક્કી કરો.'],['તૈયારી અને સમીક્ષા','નક્કી કરેલી સામગ્રી પર કામ કરીએ. તમે ડ્રાફ્ટ તપાસીને સૂચનો એકસાથે આપો.'],['તપાસ અને ડિલિવરી','નક્કી કરેલી ફાઇલો તપાસીને આપવામાં આવે છે. અંતિમ શૈક્ષણિક સમીક્ષા અને સબમિશનની જવાબદારી તમારી રહે છે.']],ctaTitle:'તમારા દસ્તાવેજને જરૂરી કાળજી આપીએ.',ctaText:'તમે કયા દસ્તાવેજ પર કામ કરો છો તે જણાવો. તમને કઈ મદદ જોઈએ છે તે નક્કી કરીએ.',footerLine:'તમારું સંશોધન. ચોકસાઈભરી રજૂઆત.',footerNote:'સ્વતંત્ર દસ્તાવેજ સહાય. યુનિવર્સિટી સાથે જોડાણ કે પ્રકાશનની ગેરંટી સૂચવાતી નથી.',footerLinks:['ગોપનીયતા','સેવાની શરતો','શૈક્ષણિક પ્રામાણિકતા','સામાન્ય પ્રશ્નો'],rights:'Digital Typist. સર્વાધિકાર સુરક્ષિત.',
pageTitles:{services:'તમારા દસ્તાવેજને અનુરૂપ સેવાઓ.',samples:'ફોર્મેટિંગ પહેલાં અને પછીનો તફાવત જુઓ.',process:'તમારો દસ્તાવેજ કેવી રીતે તૈયાર થાય છે?',about:'Digital Typist વિશે',contact:'તમારા દસ્તાવેજ વિશે જણાવો.',faq:'વારંવાર પૂછાતા પ્રશ્નો',privacy:'ગોપનીયતા અને કુકીઝ',terms:'સેવાની શરતો',integrity:'શૈક્ષણિક પ્રામાણિકતા'},
pageDescriptions:{services:'જરૂરી સહાય પસંદ કરો. દરેક કામની શરૂઆત તમારી સામગ્રી અને આપેલી માર્ગદર્શિકાની સમીક્ષાથી થાય છે.',samples:'આ નમૂના ગોઠવણીનો તફાવત સમજાવવા માટે બનાવ્યા છે. આ ગ્રાહકનું કામ, યુનિવર્સિટીનો નમૂનો કે પૂર્ણ થયેલા પ્રોજેક્ટનો પુરાવો નથી.',process:'ખર્ચ કે સમય નક્કી કરતાં પહેલાં કામ અંગે સહમતી જરૂરી છે.',about:'Digital Typist સંશોધનાર્થીઓ, લેખકો અને સંસ્થાઓને વિવિધ ભાષાઓમાં દસ્તાવેજો તૈયાર કરવામાં સહાય કરે છે.',contact:'પૂછપરછ તૈયાર કરીને WhatsApp ખોલતાં પહેલાં તપાસો. આ વેબસાઇટ તમારો દસ્તાવેજ સ્વીકારતી કે અપલોડ કરતી નથી.',faq:'કામની વિગતો, ખર્ચ, ડિલિવરી, ભાષા અને સુધારા અંગે વ્યવહારુ જવાબો.',privacy:'પૂછપરછ, ગોપનીય દસ્તાવેજો અને કુકીઝ અંગેની અમારી નીતિ વાંચો અને ગોપનીયતા વિશે અમારો સંપર્ક કરો.',terms:'કામ નક્કી કરતાં પહેલાં ચુકવણી, સુધારા, ઓર્ડર રદ કરવા, રકમ પરત મેળવવા અને ડિલિવરીની શરતો વાંચો.',integrity:'દસ્તાવેજ તૈયાર કરવામાં અમારી ભૂમિકા અને લેખક તરીકે તમારી જવાબદારીઓ જાણો.'},
included:'આ સેવામાં શું સામેલ થઈ શકે?',provide:'તમારે શું આપવું?',delivery:'તમને શું મળશે?',cost:'ખર્ચ કેવી રીતે નક્કી થાય છે?',limits:'સેવાની મર્યાદાઓ',serviceCTA:'આ સેવા વિશે વાત કરો',backServices:'બધી સેવાઓ',sampleBefore:'પહેલાં · પ્રદર્શનાત્મક',sampleAfter:'પછી · પ્રદર્શનાત્મક',sampleMessy:'અધ્યાય ૧   પ્રસ્તાવના\n૧.૧ પૃષ્ઠભૂમિ\nજુદી શીર્ષકશૈલી. અસમાન અંતર.\nકોષ્ટક ૧ ...\nઅલગ સ્વરૂપના સંદર્ભો.',sampleClean:['અધ્યાય ૧','પ્રસ્તાવના','૧.૧  અભ્યાસની પૃષ્ઠભૂમિ','શીર્ષકોનો સુસંગત ક્રમ, યોગ્ય અંતર અને વાંચવામાં સરળ લખાણ.','કોષ્ટક ૧.૧ · સ્પષ્ટ શીર્ષકવાળો કોષ્ટક','સંદર્ભો · એક નક્કી કરેલી શૈલી'],sampleCaption:'માત્ર પ્રદર્શન માટે. ગ્રાહકની માહિતી કે સંશોધન દર્શાવેલ નથી.',sampleChecks:['શીર્ષકોના એકસરખા સ્તર','ફકરાઓ વચ્ચે યોગ્ય અંતર','સ્પષ્ટ શીર્ષક અને ક્રમાંક','સંદર્ભોની એક નક્કી કરેલી શૈલી'],aboutText:'પ્રણવ રાવલે સંશોધનાર્થીઓ અને લેખકોને ટાઇપિંગ, ફોર્મેટિંગ, પ્રૂફરીડિંગ અને ડિજિટાઇઝેશનમાં મદદ કરવા માટે Digital Typistની સ્થાપના કરી.',aboutHeading:'તમારા લખાણનું લેખકત્વ તમારી પાસે જ રહે છે.',aboutBody:'તમે આપેલી સામગ્રી અને સૂચનાઓના આધારે કામ કરીએ છીએ. અસ્પષ્ટ લખાણની નોંધ કરીએ છીએ અને કામ શરૂ કરતાં પહેલાં તેની સીમા અંગે વાત કરીએ છીએ. અમારી ઓળખ કે સેવા યુનિવર્સિટીની માન્યતા સૂચવતી નથી.',
faqItems:[
  [
    "ખર્ચ કેવી રીતે નક્કી થાય છે?",
    "સેવા, ભાષા, લંબાઈ, મૂળ સામગ્રીની વાંચનીયતા, કોષ્ટકો, સંદર્ભો અને સમયમર્યાદા પરથી કોટેશન નક્કી થાય છે. આ વેબસાઇટ આપમેળે અંતિમ ભાવ આપતી નથી."
  ],
  [
    "કેટલો સમય લાગશે?",
    "સામગ્રી અને હાથ પરનું કામ તપાસીને ફાઇલ આપવાની તારીખ નક્કી કરીએ છીએ. પૂછપરછમાં તમને ફાઇલ ક્યારે જોઈએ છે તે જણાવો."
  ],
  [
    "કયા સ્વરૂપમાં ફાઇલો મળશે?",
    "કોટેશનમાં ડિલિવરીનું સ્વરૂપ નક્કી થશે. દસ્તાવેજ માટે સંપાદનયોગ્ય Word ફાઇલ અને PDF મળી શકે છે. સ્પ્રેડશીટ અને ટ્રાન્સક્રિપ્શનનું સ્વરૂપ કામ પ્રમાણે નક્કી થાય છે."
  ],
  [
    "સુધારા સામેલ છે?",
    revisions.gu
  ],
  [
    "યુનિવર્સિટી કે જર્નલમાં સ્વીકૃતિની ગેરંટી મળે?",
    "ના. ફોર્મેટિંગ અને સંપાદનથી શૈક્ષણિક મંજૂરી, પ્રકાશન કે ડિગ્રી નક્કી થતાં નથી."
  ],
  [
    "શું એડવાન્સની ટકાવારી નિશ્ચિત છે?",
    payment.gu
  ],
  [
    "અહીં આખી થીસિસ અપલોડ કરવી પડશે?",
    "ના. આ પરીક્ષણ આવૃત્તિમાં અપલોડની સુવિધા નથી. પહેલાં મૂળભૂત જરૂરિયાત જણાવો અને અપ્રકાશિત કે વ્યક્તિગત માહિતી વહેંચતાં પહેલાં યોગ્ય માધ્યમ નક્કી કરો."
  ],
  [
    "શું તમે મારા માટે સંશોધન લખી આપો છો?",
    "ના. સેવા તમારા પોતાના સંશોધન માટે દસ્તાવેજ અને સંપાદકીય સહાયની છે. અમે બનાવટી તારણો, ડેટા, સંદર્ભો કે અન્યના નામે મૂળ કામ તૈયાર કરતા નથી."
  ],
  [
    "હું ઓર્ડર રદ કરું તો શું થાય?",
    cancellation.gu
  ]
],
form:{name:'તમારું નામ (વૈકલ્પિક)',service:'જરૂરી સેવા',language:'દસ્તાવેજની ભાષા',length:'પાનાંની અંદાજિત સંખ્યા અથવા ઓડિયોનો સમય મિનિટમાં (વૈકલ્પિક)',deadline:'કામ કઈ તારીખ સુધીમાં જોઈએ છે? (વૈકલ્પિક)',message:'જરૂરિયાત ટૂંકમાં જણાવો (વૈકલ્પિક)',messageHint:'અપ્રકાશિત સંશોધન, ઓળખપત્ર કે ગોપનીય માહિતી ઉમેરશો નહીં.',prepare:'મારી પૂછપરછ તૈયાર કરો',notice:'WhatsApp ખોલતાં પહેલાં તમે સંદેશ તપાસી શકશો.',consent:'હું સમજું છું કે અહીં ફક્ત સંદેશ તૈયાર થાય છે. તેને WhatsApp પરથી મારે જાતે મોકલવાનો છે.',review:'તમારી પૂછપરછ તપાસો',reviewText:'હજી કોઈ સંદેશ મોકલાયો નથી. WhatsAppમાં તપાસીને તમે જાતે મોકલો.',open:'આ સંદેશ સાથે WhatsApp ખોલો',fallback:'ઇમેઇલ કે ફોનથી સંપર્ક કરવો છે?',select:'સેવા પસંદ કરો',dateError:'આજની અથવા ભવિષ્યની તારીખ પસંદ કરો.'},contactDirect:'સીધો સંપર્ક',primary:'મુખ્ય ફોન / WhatsApp',secondary:'વૈકલ્પિક ફોન',email:'ઈમેલ',contactPrivacy:'કામ અને ફાઇલ સંભાળની વ્યવસ્થા નક્કી ન થાય ત્યાં સુધી ગોપનીય ફાઇલો મોકલશો નહીં.',policyDraft:'પરીક્ષણ ડ્રાફ્ટ · પ્રકાશન પહેલાં માલિકની મંજૂરી જરૂરી',
privacy: [
  ["વ્યક્તિગત માહિતી", "વ્યવસાયિક પૂછપરછનો જવાબ આપવા અને સેવા પૂરી પાડવા માટે જરૂરી વ્યક્તિગત માહિતીનો જ ઉપયોગ કરીએ છીએ. અમે તમારી વ્યક્તિગત માહિતી વેચતા નથી."],
  ["પૂછપરછ ફોર્મ કેવી રીતે કામ કરે છે?", "ફોર્મ તમારા ઉપકરણ પર સંદેશ તૈયાર કરે છે. તે તમે ભરેલી વિગતો અમારા સર્વર પર મોકલતું નથી કે ફાઇલો અપલોડ કરતું નથી. WhatsAppની લિંક ખોલતાં તૈયાર કરેલું લખાણ WhatsAppને મળે છે. સંદેશ મોકલવો કે નહીં તે તમે નક્કી કરો છો."],
  ["દસ્તાવેજોની ગોપનીયતા", "અમે તમારા દસ્તાવેજો ગોપનીય રાખીએ છીએ અને લાગુ કાયદા તથા ગોપનીયતાની આવશ્યકતાઓનું પાલન કરીએ છીએ. તમારી પરવાનગી વિના પ્રચાર કે અન્ય અસંબંધિત હેતુ માટે તમારા દસ્તાવેજોનો ઉપયોગ કરતા નથી."],
  ["ડિલિવરી પછી તમારી ફાઇલો", "અંતિમ ડિલિવરી પછી તમારી ફાઇલો સુરક્ષિત રીતે સાચવવાની જવાબદારી તમારી છે. જૂની ફાઇલો ભવિષ્યમાં ફરી મળી રહેશે તેની ખાતરી આપી શકાતી નથી."],
  ["હાલની કુકીઝ અને તકનીકી નોંધો", "હાલ આ વેબસાઇટ પર મુલાકાતોનું વિશ્લેષણ કરતી Analytics સેવા સક્રિય નથી અને તેના માટે કુકીઝ મૂકાતી નથી. હોસ્ટિંગ પ્રદાતા પેજ માટેની વિનંતીઓની તકનીકી નોંધો પર પ્રક્રિયા કરી શકે છે. WhatsApp, Google અને અન્ય બાહ્ય સેવાઓની પોતાની ગોપનીયતા નીતિઓ લાગુ પડે છે."],
  ["ભવિષ્યમાં સંભવિત વિશ્લેષણ", "ભવિષ્યમાં Instagram, Facebook અને અન્ય માધ્યમો પરના પ્રચારની અસર જાણવા મુલાકાતોની સંખ્યા, અંદાજિત ભૌગોલિક વિસ્તાર, ઉપકરણનો પ્રકાર અને મુલાકાતનો સ્ત્રોત તપાસી શકીએ છીએ. જ્યાં જરૂરી હશે ત્યાં મુલાકાતીની સંમતિ લઈશું. વ્યક્તિગત માહિતી કે ગોપનીય દસ્તાવેજોની વિગતો Analytics સેવાઓને મોકલીશું નહીં."],
  ["ગોપનીયતા અંગે પૂછપરછ", "ગોપનીયતા કે દસ્તાવેજોની સંભાળ અંગેના પ્રશ્નો માટે નીચેના સરનામે ઈમેલ કરો."]
],
terms: [
  ["કામ શરૂ કરતાં પહેલાં", "પૂછપરછ કરવાથી ઓર્ડર નક્કી થતો નથી. કામ શરૂ કરતાં પહેલાં અમે તમારી સાથે કામનો વ્યાપ, કિંમત, આપવાની ફાઇલો અને ડિલિવરીની તારીખ નક્કી કરીએ છીએ અને ચુકવણીની શરતો સ્પષ્ટ કરીએ છીએ."],
  ["ચુકવણી", payment.gu],
  ["ભૂલો અને સુધારા", revisions.gu],
  ["કામ રદ કરવું અને રકમ પરત મેળવવી", cancellation.gu],
  ["અધૂરું કામ અને તમારા અધિકારો", "Digital Typist કામ પૂરું ન કરી શકે તો ન થયેલા કામ માટે તમે ચૂકવેલી રકમ પરત કરીશું. વિશેષ પરિસ્થિતિમાં પરસ્પર સંમતિથી નિર્ણય લઈશું. લાગુ કાયદા હેઠળના તમારા અધિકારો યથાવત્ રહેશે."],
  ["સમયમર્યાદા અને તાત્કાલિક કામ", "કામના પ્રકાર અને પ્રમાણ પ્રમાણે પરસ્પર સંમતિથી સમયમર્યાદા નક્કી કરીએ છીએ. ઉપલબ્ધ સમય અને ક્ષમતા પ્રમાણે તાત્કાલિક કામ સ્વીકારીએ છીએ. તેના માટે વધારાનો ચાર્જ લાગી શકે છે. તમારી પાસેથી જરૂરી સામગ્રી મોડી મળે તો ડિલિવરીની તારીખ બદલાઈ શકે છે. અનિવાર્ય કારણસર વિલંબ થાય તો તમને જાણ કરીને સાથે મળીને નવી તારીખ નક્કી કરીશું."],
  ["ફાઇલનું સ્વરૂપ અને ડિલિવરી", "અમે Word, PDF અથવા અગાઉ નક્કી કરેલા અન્ય સ્વરૂપમાં ફાઇલો આપીએ છીએ. ડિલિવરી WhatsApp, ઈમેલ, Google Drive અથવા પરસ્પર સંમતિથી નક્કી કરેલા અન્ય માધ્યમથી કરીએ છીએ."]
],
integrity: [
  ["દસ્તાવેજ અને સંપાદકીય સહાય", "અમે થીસિસ, સંશોધનપત્રો અને અન્ય દસ્તાવેજો માટે ટાઇપિંગ, ફોર્મેટિંગ, પ્રૂફરીડિંગ અને સંપાદકીય સહાય આપીએ છીએ. તમારી સંસ્થાની માર્ગદર્શિકા પ્રમાણે દસ્તાવેજ તૈયાર કરવામાં મદદ કરીએ છીએ."],
  ["સંશોધન અને લેખકત્વ", "મૂળ સંશોધન અને લેખકત્વ તમારાં જ રહે છે. અમે લેખકત્વ છુપાવતા નથી કે બનાવટી સંશોધન, ખોટા આંકડા અથવા બનાવટી સંદર્ભો તૈયાર કરતા નથી. શ્રેય આપવા અને મેળવેલી સહાય જાહેર કરવા અંગે તમારી સંસ્થાના નિયમો અનુસરો."],
  ["શૈક્ષણિક નિર્ણયો", "અમે થીસિસની મંજૂરી, ડિગ્રી, ગુણ કે સંશોધનપત્રના પ્રકાશનની ખાતરી આપતા નથી."],
  ["અંતિમ સમીક્ષા અને સબમિશન", "દસ્તાવેજની અંતિમ શૈક્ષણિક સમીક્ષા અને સબમિશનની જવાબદારી તમારી છે."]
],
homeFaq:'તમારા પ્રશ્નોના જવાબ.',readFaq:'બધા પ્રશ્નો વાંચો',langSwitch:'English',currentLanguage:'ગુજરાતી',docLabel:'પ્રદર્શનાત્મક દસ્તાવેજ',docTitle:'સુવ્યવસ્થિત થીસિસ.',docSub:'રચના. સ્પષ્ટતા. એકરૂપતા.',docChapter:'અધ્યાય ૦૧',docHeading:'પ્રસ્તાવના',docStatus:'દરેક વિગતમાં કાળજી',docFooter:'તમારા વિચારો. તમારું લેખકત્વ.'
}
};
