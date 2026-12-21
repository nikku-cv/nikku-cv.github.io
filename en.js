/* Englische Texte der Website.
   T: Texte aus index.html, der Schlüssel steht dort im Attribut data-i (bzw. data-ia für aria-label).
   UI: kurze Texte, die das Skript erzeugt. PROJECTS: Projekte, Reihenfolge der Bildtexte wie in index.html. */
const EC='<span class="nw">e-commerce</span>';
const EN={
meta:{
  title:"NIKKU · Nick Bredis – E-Commerce & Design",
  desc:"Portfolio of Nick Bredis: online shops, product images, logos and brand concepts. Commercial assistant in e-commerce with an eye for design."
},
UI:{
  view:"View project →",all:"← All projects",stands:"What the brand stands for",palette:"Color palette",
  film:"Logo animation showing the color versions",filmAria:"NIKKU logo animation in turquoise, black and white",
  starAria:"NIKKU logo with the star between the two Ks highlighted",
  copied:"Address copied.",copyFail:"Copying didn’t work, please select the address manually."
},
T:{
  "a-home":"NIKKU home page","a-menu":"Open menu","a-legal":"Legal",
  "n-home":"Home","n-projects":"Projects","n-about":"About me","n-contact":"Contact",
  "h-title":`<span class="nw">E-commerce</span> know-how.<br><em>With an eye for design.</em>`,
  "h-lead":`I’m Nick, a commercial assistant in ${EC} from near Schweinfurt, Germany. During my vocational training I got to know the business side of online shops. Alongside that, I’ve been designing logos, graphics and product images for years. This is where I show what has come out of it.`,
  "h-ctas":'<a class="btn pri" href="#projekte">View projects</a><a class="btn" href="#kontakt">Get in touch</a>',
  "h-work-e":"Selected work","h-work":"Three online shops from my training.","h-all":"All projects →",
  "h-svc-e":"What I bring","h-svc":"Business knowledge and hands-on design skills.",
  "s1":"Online shops","s1p":"Building and maintaining shops with WordPress, WooCommerce and PrestaShop, adding products and designing pages. My training also covered the basics of product ranges, marketing and order processing.",
  "s2":"Product images","s2p":"Cut-outs, retouching and consistent backgrounds in Photoshop and Affinity, so that a whole product range looks coherent in the shop.",
  "s3":"Graphics &amp; branding","s3p":"Logos, social media graphics and brand concepts, from the first idea to the finished look.",
  "h-cta":`Looking for someone to strengthen your ${EC} team?`,"h-cta-b":"Write to me",
  "p-e":"Projects","p-h":"Work &amp; concepts",
  "p-p":"Three shop projects from my training at BSZ Würzburg, a vocational school, my own brand NIKKU and a look at how I got into design. You can find more images on Behance.",
  "p-be":"More on Behance ↗",
  "a-e":'About me · <span lang="ja">自己紹介</span>',
  "a-p":`“Konnichiwa” is Japanese and means something like “hello” or “good afternoon.” It’s nice to have you here. I’m Nick, and this is the story of how I found my way into design and why I want to work in ${EC} today.`,
  "a-prose":`<p>I started getting into design when I was 16 and tried out quite a lot at first: 3D modeling, photography, video editing, animation in After Effects, drawing, image editing and graphic design. Much of it was simply curiosity. What stuck most were graphic design and image editing.</p>
      <p>My vocational training as a commercial assistant in ${EC} at BSZ Würzburg, which I completed in 2026, added the other side: how an online shop works, from the product range to the product import. That’s when I noticed how well the two fit together. A shop needs coherent images, and good images only help if they end up in the shop properly.</p>
      <p>Everything I tried out in the years before that is shown in <a class="tl" href="#werdegang">My path</a>. And you can read why my work goes by the name NIKKU on the <a class="tl" href="#nikku">brand page</a>.</p>
      <p>I’m currently looking for a job in ${EC} or media design, ideally somewhere the two come together.</p>`,
  "a-yoro":"<em>Yoroshiku onegaishimasu.</em> In Japan, people say this when they meet someone for the first time or start working together. It roughly means “I look forward to working with you.”",
  "a-skills":["WordPress","WooCommerce","PrestaShop","Affinity","Adobe Photoshop","Canva","CSV product import","Product photography","After Effects","MS Office"].map(x=>`<span>${x}</span>`).join(""),
  "c-e":"Contact","c-h":"Let’s talk.",
  "c-p":"For job offers or questions about my work: send me an email. I usually reply within two days.",
  "c-mail":"Email","c-btns-m":"Write an email","c-btns-c":"Copy address",
  "c-social":"Work samples on Behance, professional updates on LinkedIn and insights on Instagram.",
  "f-imp":"Legal notice","f-dat":"Privacy policy","l-e":"Legal","i-h":"Legal notice","d-h":"Privacy policy",
  "i-body":`<p class="note">This is a translation for your convenience. The German version is legally binding.</p>
<p>Nick Bredis<br>Schillerstraße 7<br>97469 Gochsheim<br>Germany</p>
<h2>Contact</h2>
<p>Phone: <a href="tel:+4915679847367">+49 15679 847367</a><br>Email: contact.nikku.cv@gmail.com</p>
<p class="src">Source: <a href="https://www.e-recht24.de/impressum-generator.html">https://www.e-recht24.de/impressum-generator.html</a> (German original)</p>`,
  "d-body":`<p class="note">This is a translation for your convenience. The German version is legally binding.</p>
<h2>1. Privacy at a glance</h2>
<h3>General information</h3>
<p>The following information gives you a simple overview of what happens to your personal data when you visit this website. Personal data is any data that can be used to identify you personally. For detailed information on data protection, please see our privacy policy set out below this text.</p>
<h3>Data collection on this website</h3>
<h4>Who is responsible for data collection on this website?</h4>
<p>The data on this website is processed by the website operator. You can find the operator’s contact details in the section “Information on the controller” in this privacy policy.</p>
<h4>How do we collect your data?</h4>
<p>Some of your data is collected because you provide it to us. This may, for example, be data that you enter in a contact form.</p>
<p>Other data is collected by our IT systems automatically, or after you have given your consent, when you visit the website. This is mainly technical data (e.g. internet browser, operating system or the time the page was accessed). This data is collected automatically as soon as you enter this website.</p>
<h4>What do we use your data for?</h4>
<p>Some of the data is collected to ensure that the website is provided without errors. Other data may be used to analyze your user behavior. If contracts can be concluded or initiated via the website, the data transmitted is also processed for contract offers, orders or other inquiries about commissions.</p>
<h4>What rights do you have regarding your data?</h4>
<p>You have the right to receive information about the origin, recipients and purpose of your stored personal data at any time and free of charge. You also have the right to request that this data be corrected or erased. If you have given your consent to data processing, you can withdraw this consent at any time with effect for the future. You also have the right, under certain circumstances, to request that the processing of your personal data be restricted. Furthermore, you have the right to lodge a complaint with the competent supervisory authority.</p>
<p>You can contact us at any time about this and any other questions on data protection.</p>

<h2>2. Hosting</h2>
<p>We host the content of our website with the following provider:</p>
<h3>External hosting</h3>
<p>This website is hosted externally. The personal data collected on this website is stored on the servers of the host(s). This may include, in particular, IP addresses, contact requests, metadata and communication data, contract data, contact details, names, website access data and other data generated via a website.</p>
<p>External hosting is carried out for the purpose of performing contracts with our potential and existing customers (Art. 6(1)(b) GDPR) and in the interest of a secure, fast and efficient provision of our online offering by a professional provider (Art. 6(1)(f) GDPR). Where corresponding consent has been requested, processing is carried out exclusively on the basis of Art. 6(1)(a) GDPR and Section 25(1) TDDDG (the German act on data protection in telecommunications and digital services), insofar as the consent covers the storage of cookies or access to information on the user’s device (e.g. device fingerprinting) within the meaning of the TDDDG. Consent can be withdrawn at any time.</p>
<p>Our host(s) will process your data only to the extent necessary to fulfill their service obligations and will follow our instructions regarding this data.</p>
<p>We use the following host(s):</p>
<p>GitHub, Inc.<br>88 Colin P. Kelly Jr. Street<br>San Francisco, CA 94107<br>USA</p>
<h3>Server log files and data transfer to the USA</h3>
<p>When you access this website, GitHub automatically records technical data in what are known as server log files, for example the IP address, date and time of access, browser type and operating system. This data is used to provide the website securely and reliably. We ourselves have no access to this data.</p>
<p>GitHub, Inc. is based in the USA. When you use this website, personal data, in particular your IP address, may therefore be transferred to servers in the USA. The USA is a third country within the meaning of the GDPR. According to its own statements, GitHub bases the transfer on the standard contractual clauses of the European Commission. Processing is based on our legitimate interest in providing the website securely and reliably (Art. 6(1)(f) GDPR).</p>
<p>You can find more information in GitHub’s privacy statement: <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement</a>.</p>

<h2>3. General and mandatory information</h2>
<h3>Data protection</h3>
<p>The operators of these pages take the protection of your personal data very seriously. We treat your personal data confidentially and in accordance with the statutory data protection regulations and this privacy policy.</p>
<p>When you use this website, various personal data is collected. Personal data is data that can be used to identify you personally. This privacy policy explains which data we collect and what we use it for. It also explains how and for what purpose this is done.</p>
<p>Please note that data transmission over the internet (e.g. when communicating by email) can have security gaps. Complete protection of data against access by third parties is not possible.</p>
<h3>Information on the controller</h3>
<p>The controller responsible for data processing on this website is:</p>
<p>Nick Bredis<br>Schillerstraße 7<br>97469 Gochsheim<br>Germany</p>
<p>Phone: <a href="tel:+4915679847367">+49 15679 847367</a><br>Email: contact.nikku.cv@gmail.com</p>
<p>The controller is the natural or legal person who, alone or jointly with others, decides on the purposes and means of processing personal data (e.g. names, email addresses or similar).</p>
<h3>Storage period</h3>
<p>Unless a more specific storage period is stated in this privacy policy, your personal data will remain with us until the purpose of the data processing no longer applies. If you make a legitimate request for erasure or withdraw your consent to data processing, your data will be erased unless we have other legally permissible reasons for storing your personal data (e.g. retention periods under tax or commercial law); in the latter case, the data will be erased once these reasons no longer apply.</p>
<h3>General information on the legal bases for data processing on this website</h3>
<p>If you have consented to data processing, we process your personal data on the basis of Art. 6(1)(a) GDPR or, where special categories of data under Art. 9(1) GDPR are processed, Art. 9(2)(a) GDPR. If you have expressly consented to the transfer of personal data to third countries, data is also processed on the basis of Art. 49(1)(a) GDPR. If you have consented to the storage of cookies or to access to information on your device (e.g. via device fingerprinting), data is additionally processed on the basis of Section 25(1) TDDDG. Consent can be withdrawn at any time. If your data is required to perform a contract or to carry out pre-contractual measures, we process your data on the basis of Art. 6(1)(b) GDPR. We also process your data where this is necessary to comply with a legal obligation, on the basis of Art. 6(1)(c) GDPR. Data may furthermore be processed on the basis of our legitimate interest under Art. 6(1)(f) GDPR. The following paragraphs of this privacy policy provide information on the legal bases that apply in each individual case.</p>
<h3>Recipients of personal data</h3>
<p>As part of our business activities, we work with various external parties. In some cases this also requires personal data to be transferred to these external parties. We only pass on personal data to external parties if this is necessary for the performance of a contract, if we are legally obliged to do so (e.g. passing on data to tax authorities), if we have a legitimate interest in passing on the data under Art. 6(1)(f) GDPR, or if another legal basis permits the transfer. When using processors, we only pass on our customers’ personal data on the basis of a valid data processing agreement. In the case of joint processing, a joint controller agreement is concluded.</p>
<h3>Withdrawing your consent to data processing</h3>
<p>Many data processing operations are only possible with your express consent. You can withdraw consent you have already given at any time. The lawfulness of the data processing carried out until the withdrawal remains unaffected.</p>
<h3>Right to object to data collection in special cases and to direct marketing (Art. 21 GDPR)</h3>
<p>IF DATA IS PROCESSED ON THE BASIS OF ART. 6(1)(E) OR (F) GDPR, YOU HAVE THE RIGHT TO OBJECT AT ANY TIME TO THE PROCESSING OF YOUR PERSONAL DATA ON GROUNDS RELATING TO YOUR PARTICULAR SITUATION; THIS ALSO APPLIES TO PROFILING BASED ON THESE PROVISIONS. THE RESPECTIVE LEGAL BASIS ON WHICH PROCESSING IS BASED CAN BE FOUND IN THIS PRIVACY POLICY. IF YOU OBJECT, WE WILL NO LONGER PROCESS THE PERSONAL DATA CONCERNED UNLESS WE CAN DEMONSTRATE COMPELLING LEGITIMATE GROUNDS FOR THE PROCESSING WHICH OVERRIDE YOUR INTERESTS, RIGHTS AND FREEDOMS, OR THE PROCESSING SERVES THE ESTABLISHMENT, EXERCISE OR DEFENSE OF LEGAL CLAIMS (OBJECTION UNDER ART. 21(1) GDPR).</p>
<p>IF YOUR PERSONAL DATA IS PROCESSED FOR DIRECT MARKETING PURPOSES, YOU HAVE THE RIGHT TO OBJECT AT ANY TIME TO THE PROCESSING OF PERSONAL DATA CONCERNING YOU FOR SUCH MARKETING; THIS ALSO APPLIES TO PROFILING INSOFAR AS IT IS RELATED TO SUCH DIRECT MARKETING. IF YOU OBJECT, YOUR PERSONAL DATA WILL SUBSEQUENTLY NO LONGER BE USED FOR DIRECT MARKETING PURPOSES (OBJECTION UNDER ART. 21(2) GDPR).</p>
<h3>Right to lodge a complaint with the competent supervisory authority</h3>
<p>In the event of infringements of the GDPR, the persons concerned have the right to lodge a complaint with a supervisory authority, in particular in the Member State of their habitual residence, their place of work or the place of the alleged infringement. The right to lodge a complaint is without prejudice to any other administrative or judicial remedies.</p>
<h3>Right to data portability</h3>
<p>You have the right to have data that we process automatically on the basis of your consent or in performance of a contract handed over to you or to a third party in a commonly used, machine-readable format. If you request the direct transfer of the data to another controller, this will only be done where technically feasible.</p>
<h3>Access, rectification and erasure</h3>
<p>Within the scope of the applicable legal provisions, you have the right at any time to obtain, free of charge, information about your stored personal data, its origin and recipients and the purpose of the data processing and, where applicable, a right to rectification or erasure of this data. You can contact us at any time about this and any other questions on personal data.</p>
<h3>Right to restriction of processing</h3>
<p>You have the right to request that the processing of your personal data be restricted. You can contact us about this at any time. The right to restriction of processing applies in the following cases:</p>
<ul>
<li>If you dispute the accuracy of your personal data stored by us, we usually need time to check this. For the duration of the check, you have the right to request that the processing of your personal data be restricted.</li>
<li>If the processing of your personal data was or is unlawful, you can request restriction of the data processing instead of erasure.</li>
<li>If we no longer need your personal data but you need it to exercise, defend or establish legal claims, you have the right to request restriction of the processing of your personal data instead of erasure.</li>
<li>If you have lodged an objection under Art. 21(1) GDPR, your interests and ours must be weighed against each other. As long as it has not been determined whose interests prevail, you have the right to request that the processing of your personal data be restricted.</li>
</ul>
<p>If you have restricted the processing of your personal data, this data may, apart from being stored, only be processed with your consent or for the establishment, exercise or defense of legal claims or to protect the rights of another natural or legal person or for reasons of important public interest of the European Union or a Member State.</p>
<h3>SSL or TLS encryption</h3>
<p>For security reasons and to protect the transmission of confidential content, such as orders or inquiries that you send to us as the site operator, this site uses SSL or TLS encryption. You can recognize an encrypted connection by the browser’s address bar changing from “http://” to “https://” and by the padlock symbol in your browser bar.</p>
<p>When SSL or TLS encryption is activated, the data you transmit to us cannot be read by third parties.</p>

<h2>4. Data collection on this website</h2>
<h3>Inquiries by email, telephone or fax</h3>
<p>If you contact us by email, telephone or fax, your inquiry including all personal data arising from it (name, inquiry) will be stored and processed by us for the purpose of handling your request. We do not pass on this data without your consent.</p>
<p>This data is processed on the basis of Art. 6(1)(b) GDPR if your inquiry is related to the performance of a contract or is necessary to carry out pre-contractual measures. In all other cases, processing is based on our legitimate interest in effectively handling the inquiries addressed to us (Art. 6(1)(f) GDPR) or on your consent (Art. 6(1)(a) GDPR) if this has been requested; consent can be withdrawn at any time.</p>
<p>The data you send us via contact requests will remain with us until you ask us to erase it, withdraw your consent to its storage or the purpose for storing the data no longer applies (e.g. once your request has been dealt with). Mandatory statutory provisions, in particular statutory retention periods, remain unaffected.</p>
<h3>Email provider (Gmail)</h3>
<p>We use the Gmail service for email communication. The provider is Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland. If you write us an email, your message and the personal data it contains will be stored and processed on Google’s servers.</p>
<p>This may also involve data being transferred to Google LLC in the USA. Google LLC is certified under the EU-US Data Privacy Framework (DPF). The DPF is an agreement between the European Union and the USA that is intended to ensure compliance with European data protection standards when data is processed in the USA.</p>
<p>Gmail is used on the basis of our legitimate interest in reliable and secure email communication (Art. 6(1)(f) GDPR). You can find more information in Google’s privacy policy: <a href="https://policies.google.com/privacy?hl=en" target="_blank" rel="noopener">policies.google.com/privacy</a>.</p>
<p class="src">Source: <a href="https://www.e-recht24.de">https://www.e-recht24.de</a> (German original)</p>`
},
PROJECTS:{
  wohnsinn:{k:"Online shop · Final training project",
    d:"My final training project: a complete online shop for sustainable furniture with more than 40 products, built single-handedly in PrestaShop in around six months.",
    long:`WohnSinn is the final project of my training as a state-certified commercial assistant in ${EC}. The name plays on the German words for “living” and “sense.”|The task was to plan and build a complete online shop on my own in around six months: from the brand and product photos to legally compliant content and the finished shop, without ready-made templates.`,
    facts:[["My role","Solo: concept, brand development, shop setup, product images, content"],["Duration","Around 6 months"],["Product range","More than 40 products"],["Shop system","PrestaShop"],["Typography","Futura PT, Termina, Cormorant Garamond"]],
    story:[["The biggest challenge","A shop only looks professional if all the product images match. That’s why I edited every product in the same way, with the same background and the same style, as you can see in the before-and-after comparison below.|After that, the images and product data had to get into the shop. Instead of creating more than 40 products one by one, I imported them into PrestaShop using CSV files. For this to work, every column has to match the shop’s fields exactly, otherwise images are missing or data ends up in the wrong place.|Around 30 of these items had to be taken over from other shops. I used AI for this step: it converted the existing product data into the right CSV format for PrestaShop. That left more time for design, product images and content."]],
    tags:["PrestaShop","Branding","Product images"],
    caps:["Shop home page with custom banners and product overview","Logo: the wordmark contains a roof, a chair, a table and a leaf","Complete project presentation with typography, colors, before-and-after comparison and advertising banners"]},
  namiya:{k:"Online shop · School project",
    d:"Online shop for Japanese sweets and snacks in PrestaShop, with its own mascot and social media posts.",
    long:"NAMIYA is a school project from my training that I carried out on my own: a brand and an online shop for Japanese sweets and snacks. I developed the logo with its own mascot, designed social media posts for promotions and new products, and built the shop in PrestaShop with categories ranging from sweets to snack boxes.",
    facts:[["My role","Solo: logo and mascot, social media design, online shop"],["Shop system","PrestaShop"],["Focus","One brand look across all channels"]],
    story:[["Consistent images for colorful products","Japanese snacks come in bright and very different packaging.|To keep the shop looking calm and tidy all the same, I prepared all the product images in a consistent style. They were then added to the range via CSV import, which made it possible to create many products at once instead of entering each one by hand."]],
    tags:["PrestaShop","Logo","Social media"],
    caps:["Logo with mascot and Japanese lettering なみや","Logo version with wave pattern","Instagram posts for promotions and new products","Home page of the online shop"]},
  newage:{k:"Streetwear shop · School team project",
    d:"Sustainable streetwear with WooCommerce, created in a team of three. My part: website, product design and the voting idea.",
    long:"NewAge is a sustainable streetwear brand that three of us created as a school project.|My part was building the website with WooCommerce and the product design. The idea of letting the community vote on new designs came from me.",
    facts:[["My part","Website with WooCommerce, product design, voting concept"],["Team","3 people"]],
    tags:["WooCommerce","WordPress","Product design"],
    caps:["Logo","Voting page: the community votes on new designs","“monitoring offline” shirt design as a mockup"]},
  werdegang:{t:"My path",k:"Personal work · since I was 16",
    d:"Photography, illustration, logos and brand concepts: what I’ve tried out since I was 16.",
    long:"Long before I built online shops during my training, I was one thing above all: curious. It started when I was 16, and since then I’ve tried my hand at photography, illustration, 3D modeling, video editing, animation and graphic design.|Not all of it has stayed with me, but every subject has left something behind that I still use today. Here is a selection, from my own photos and practice projects based on briefs to my first paid commission.",
    facts:[["Period","Since I was 16"],["Areas","Photography, illustration, logo design, brand concepts"],["Background","Self-taught: my own practice projects and one paid commission"]],
    tags:["Photography","Illustration","Logo design"],
    chapters:[
      ["Photography","In 2022 I spent a lot of time in the woods with my Sony SLT-A58. I was interested in the little things: moss on a tree stump, a mushroom, a single green leaf among the old foliage.|It taught me to work with light, depth of field and framing. That’s exactly what I need for product images today.",["Nature photography, taken with the Sony SLT-A58 (2022)"],"Personal work"],
      ["Illustration","Three animals reduced to simple shapes: a lizard, a turtle and a snake. Soft shadows and a light grain give the flat areas depth, while the palette deliberately sticks to shades of green.",["Illustration series with three animals"],"Personal work"],
      ["NextLife: from lettering to logo","I designed the logo for NextLife, a gaming server, as a paid commission. It’s the best example of how I work: the starting point was the abbreviation NEX in Arial. I then pushed the letters into each other and removed the middle bar of the E.|NEX immediately made me think of “next,” in other words a step forward. That’s why one stroke of the X becomes an arrow in the E. Finally, I added an outline, a gradient and shadows. In the finished version for NextLife, palm trees and the word “Life” complete the logo.",["Development of the logo in five steps","Finished logo for the gaming server NextLife"],"Commissioned work"],
      ["RUSH: logo based on a brief","To practice logo design as it works with real clients, I used a brief generator to create fictional assignments. RUSH was about an airline for people who live alone. The brief asked for a combination mark in yellow that can also be embroidered on uniforms.|That’s why the symbol consists of just a few bold shapes: an arrow that also looks like a plane taking off. Fine details wouldn’t have worked on fabric. The construction grid shows how the shape is built.",["Brief, construction grid and application of the RUSH logo"],"Practice project"],
      ["VOT?: smoothie brand","Also based on a fictional brief: a smoothie brand with a wink. I was inspired by the brand yFood. The English “what” becomes “vot,” the O has two leaves like a fruit, and the question mark is a fixed part of the name.|The bottles say “Vot is this?” and each flavor gets its own color and small hand-drawn symbols.",["Logo of the smoothie brand VOT?","Bottle design for the strawberry and banana flavors"],"Practice project"]]},
  nikku:{k:"Personal brand",
    d:"My name in Japanese. A star appears between the two mirrored Ks without actually being drawn.",
    long:'NIKKU is my own name, just in Japanese. Nick is written <span style="white-space:nowrap">ニック</span> in katakana and pronounced “Nikku,” because a word in Japanese can’t end in a hard consonant. The short “k” therefore becomes “ku.”|This is the name I show my work under. It connects the two sides that make me who I am: my perfectly ordinary first name and the Japanese design that has been with me for years.',
    facts:[["Name","Nick → ニック (Nikku)"],["Logo","Wordmark with a hidden star"],["Colors","Turquoise on black, orange as an accent"],["Typefaces","Sora for headings, Inter for text"]],
    story:[
      ["How the logo is built","The logo consists only of geometric shapes. All strokes have the same thickness, and the n and the u are exactly the same shape, just rotated by 180 degrees. This makes the word look calm and balanced.|In the middle, the two Ks mirror each other and touch at their curves. A four-pointed star appears in the space between them. I didn’t draw it, it comes from the letters alone. Most people only discover it at second glance, and that was exactly the idea."],
      ["Why a star","The Japanese word for star is 星 (hoshi). Before there were maps and GPS, travelers used the stars to find their way. For me, the star therefore stands for a clear goal. I know where I want to go in my career, even if not every step on the way is decided yet."],
      ["Colors and versions","The main version is turquoise on black. The black stays in the background and lets projects and images stand out. The turquoise is strong enough to catch the eye without being garish.|Orange appears in exactly one place: as the dot on the i. Because it’s so rare, it becomes the focal point. For other backgrounds, the logo also comes in white and in black, as the animation below shows."]],
    values:[["静","Calm, not noise","Plenty of dark space, few colors and no effects that are only there for their own sake."],["精","Precision","Consistent stroke widths in the logo, uniform product images in the shop and clean data for the import."],["志","Perseverance","I’ve been teaching myself design since I was 16, and I’m not going to stop."]],
    tags:["Logo","Corporate design","Animation"]}
}};
