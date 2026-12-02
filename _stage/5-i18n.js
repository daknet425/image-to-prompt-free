(function(){
var LANGS=['en','es','fr','de','pt','it','nl'];
var T={
'Home':['Inicio','Accueil','Start','Início','Home','Home'],
'Inspiration':['Inspiración','Inspiration','Inspiration','Inspiração','Ispirazione','Inspiratie'],
'Tutorials':['Tutoriales','Tutoriels','Anleitungen','Tutoriais','Tutorial','Handleidingen'],
'Tools':['Herramientas','Outils','Tools','Ferramentas','Strumenti','Tools'],
'Pricing':['Precios','Tarifs','Preise','Preços','Prezzi','Prijzen'],
'Search...':['Buscar...','Rechercher...','Suchen...','Pesquisar...','Cerca...','Zoeken...'],
'Search examples':['Buscar ejemplos','Rechercher des exemples','Beispiele durchsuchen','Pesquisar exemplos','Cerca esempi','Voorbeelden zoeken'],
'Feedback':['Comentarios','Avis','Feedback','Feedback','Feedback','Feedback'],
'Send feedback':['Enviar comentarios','Envoyer un avis','Feedback senden','Enviar feedback','Invia feedback','Feedback sturen'],
'Theme':['Tema','Thème','Design','Tema','Tema','Thema'],
'Switch theme':['Cambiar tema','Changer de thème','Design wechseln','Mudar tema','Cambia tema','Thema wisselen'],
'Menu':['Menú','Menu','Menü','Menu','Menu','Menu'],
'Open menu':['Abrir menú','Ouvrir le menu','Menü öffnen','Abrir menu','Apri il menu','Menu openen'],
'Language':['Idioma','Langue','Sprache','Idioma','Lingua','Taal'],
'/ Image to Prompt':['/ Imagen a prompt','/ Image vers prompt','/ Bild zu Prompt','/ Imagem para prompt','/ Immagine in prompt','/ Afbeelding naar prompt'],
'Free Image to Prompt Generator':['Generador gratuito de prompts a partir de imágenes','Générateur gratuit de prompt à partir d\u2019une image','Kostenloser Bild-zu-Prompt-Generator','Gerador gratuito de prompt a partir de imagem','Generatore gratuito di prompt da immagine','Gratis afbeelding-naar-prompt-generator'],
'Upload any image and get an AI prompt you can paste into Midjourney, Stable Diffusion, DALL-E or Flux. No signup. Fast Cloud AI sends the image to Google for analysis; the Local AI options process it inside your browser and never upload it.':['Sube cualquier imagen y obtén un prompt de IA que puedes pegar en Midjourney, Stable Diffusion, DALL-E o Flux. Sin registro. La IA rápida en la nube envía la imagen a Google para analizarla; las opciones de IA local la procesan en tu navegador y nunca la suben.','Importez n\u2019importe quelle image et obtenez un prompt IA à coller dans Midjourney, Stable Diffusion, DALL-E ou Flux. Sans inscription. L\u2019IA rapide dans le cloud envoie l\u2019image à Google pour analyse ; les options d\u2019IA locale la traitent dans votre navigateur et ne l\u2019envoient jamais.','Lade ein beliebiges Bild hoch und erhalte einen KI-Prompt für Midjourney, Stable Diffusion, DALL-E oder Flux. Ohne Anmeldung. Die schnelle Cloud-KI sendet das Bild zur Analyse an Google; die lokalen KI-Optionen verarbeiten es in deinem Browser und laden es nie hoch.','Envie qualquer imagem e receba um prompt de IA para colar no Midjourney, Stable Diffusion, DALL-E ou Flux. Sem cadastro. A IA rápida na nuvem envia a imagem ao Google para análise; as opções de IA local processam tudo no seu navegador e nunca enviam a imagem.','Carica una qualsiasi immagine e ottieni un prompt IA da incollare in Midjourney, Stable Diffusion, DALL-E o Flux. Senza registrazione. L\u2019IA veloce nel cloud invia l\u2019immagine a Google per l\u2019analisi; le opzioni di IA locale la elaborano nel tuo browser e non la caricano mai.','Upload een afbeelding en krijg een AI-prompt die je kunt plakken in Midjourney, Stable Diffusion, DALL-E of Flux. Zonder account. De snelle cloud-AI stuurt de afbeelding naar Google voor analyse; de lokale AI-opties verwerken hem in je browser en uploaden hem nooit.'],
'Image to Prompt':['Imagen a prompt','Image vers prompt','Bild zu Prompt','Imagem para prompt','Immagine in prompt','Afbeelding naar prompt'],
'Text to Prompt':['Texto a prompt','Texte vers prompt','Text zu Prompt','Texto para prompt','Testo in prompt','Tekst naar prompt'],
'Upload':['Subir','Importer','Hochladen','Enviar','Carica','Uploaden'],
'Image URL':['URL de imagen','URL de l\u2019image','Bild-URL','URL da imagem','URL immagine','Afbeeldings-URL'],
'Click, drop or paste an image here':['Haz clic, suelta o pega una imagen aquí','Cliquez, déposez ou collez une image ici','Klicken, ablegen oder ein Bild einfügen','Clique, solte ou cole uma imagem aqui','Fai clic, trascina o incolla qui un\u2019immagine','Klik, sleep of plak hier een afbeelding'],
'Choose an image':['Elegir una imagen','Choisir une image','Bild auswählen','Escolher uma imagem','Scegli un\u2019immagine','Kies een afbeelding'],
'Load':['Cargar','Charger','Laden','Carregar','Carica','Laden'],
'The image loads directly from its server. Some sites block this; if loading fails, download the image and upload it instead.':['La imagen se carga directamente desde su servidor. Algunos sitios lo bloquean; si falla, descarga la imagen y súbela.','L\u2019image est chargée directement depuis son serveur. Certains sites bloquent cela ; en cas d\u2019échec, téléchargez l\u2019image puis importez-la.','Das Bild wird direkt von seinem Server geladen. Manche Seiten blockieren das; falls es fehlschlägt, lade das Bild herunter und hoche es hoch.','A imagem é carregada diretamente do servidor dela. Alguns sites bloqueiam isso; se falhar, baixe a imagem e envie o arquivo.','L\u2019immagine viene caricata direttamente dal suo server. Alcuni siti lo bloccano; se non funziona, scarica l\u2019immagine e caricala.','De afbeelding wordt rechtstreeks van haar server geladen. Sommige sites blokkeren dit; download de afbeelding en upload hem dan zelf.'],
'Analysis quality':['Calidad del análisis','Qualité de l\u2019analyse','Analysequalität','Qualidade da análise','Qualità dell\u2019analisi','Analysekwaliteit'],
'Fast Cloud AI (instant, image goes to Google)':['IA rápida en la nube (instantánea, la imagen va a Google)','IA rapide dans le cloud (instantanée, l\u2019image va chez Google)','Schnelle Cloud-KI (sofort, Bild geht an Google)','IA rápida na nuvem (instantânea, a imagem vai ao Google)','IA veloce nel cloud (immediata, l\u2019immagine va a Google)','Snelle cloud-AI (direct, afbeelding gaat naar Google)'],
'Local Detailed AI (private, longer text, about 260 MB first download)':['IA local detallada (privada, texto más largo, unos 260 MB en la primera descarga)','IA locale détaillée (privée, texte plus long, environ 260 Mo au premier téléchargement)','Lokale detaillierte KI (privat, längerer Text, ca. 260 MB beim ersten Download)','IA local detalhada (privada, texto mais longo, cerca de 260 MB no primeiro download)','IA locale dettagliata (privata, testo più lungo, circa 260 MB al primo download)','Lokale gedetailleerde AI (privé, langere tekst, ca. 260 MB bij de eerste download)'],
'Local Quick AI (private, short caption, about 230 MB first download)':['IA local rápida (privada, descripción corta, unos 230 MB en la primera descarga)','IA locale rapide (privée, légende courte, environ 230 Mo au premier téléchargement)','Lokale schnelle KI (privat, kurze Beschreibung, ca. 230 MB beim ersten Download)','IA local rápida (privada, legenda curta, cerca de 230 MB no primeiro download)','IA locale veloce (privata, didascalia breve, circa 230 MB al primo download)','Lokale snelle AI (privé, korte beschrijving, ca. 230 MB bij de eerste download)'],
'Fast Cloud AI sends your image to Google Gemini through our relay for analysis. The image is not stored and no account is needed. Pick a Local AI option to keep the image on your device.':['La IA rápida en la nube envía tu imagen a Google Gemini a través de nuestro relay para analizarla. La imagen no se guarda y no hace falta cuenta. Elige una opción de IA local para que la imagen no salga de tu dispositivo.','L\u2019IA rapide dans le cloud envoie votre image à Google Gemini via notre relais pour analyse. L\u2019image n\u2019est pas conservée et aucun compte n\u2019est requis. Choisissez une option d\u2019IA locale pour garder l\u2019image sur votre appareil.','Die schnelle Cloud-KI sendet dein Bild über unser Relay zur Analyse an Google Gemini. Das Bild wird nicht gespeichert und es ist kein Konto nötig. Wähle eine lokale KI-Option, damit das Bild auf deinem Gerät bleibt.','A IA rápida na nuvem envia sua imagem ao Google Gemini por meio do nosso relay para análise. A imagem não é armazenada e não é preciso conta. Escolha uma opção de IA local para manter a imagem no seu dispositivo.','L\u2019IA veloce nel cloud invia la tua immagine a Google Gemini tramite il nostro relay per l\u2019analisi. L\u2019immagine non viene salvata e non serve un account. Scegli un\u2019opzione di IA locale per tenere l\u2019immagine sul tuo dispositivo.','De snelle cloud-AI stuurt je afbeelding via onze relay naar Google Gemini voor analyse. De afbeelding wordt niet opgeslagen en er is geen account nodig. Kies een lokale AI-optie om de afbeelding op je apparaat te houden.'],
'Privacy':['Privacidad','Confidentialité','Datenschutz','Privacidade','Privacy','Privacy'],
'Creative direction (optional)':['Dirección creativa (opcional)','Direction créative (facultatif)','Kreative Richtung (optional)','Direção criativa (opcional)','Direzione creativa (facoltativo)','Creatieve richting (optioneel)'],
'Keep the description neutral':['Mantener la descripción neutral','Garder une description neutre','Beschreibung neutral lassen','Manter a descrição neutra','Mantieni la descrizione neutra','Beschrijving neutraal houden'],
'Photographic':['Fotográfico','Photographique','Fotografisch','Fotográfico','Fotografico','Fotografisch'],
'Watercolor illustration':['Ilustración en acuarela','Illustration à l\u2019aquarelle','Aquarell-Illustration','Ilustração em aquarela','Illustrazione ad acquerello','Aquarelillustratie'],
'3D render':['Render 3D','Rendu 3D','3D-Rendering','Render 3D','Render 3D','3D-render'],
'Editorial illustration':['Ilustración editorial','Illustration éditoriale','Redaktionelle Illustration','Ilustração editorial','Illustrazione editoriale','Redactionele illustratie'],
'Pixel art':['Pixel art','Pixel art','Pixel-Art','Pixel art','Pixel art','Pixelart'],
'Line drawing':['Dibujo lineal','Dessin au trait','Strichzeichnung','Desenho de linhas','Disegno a linee','Lijntekening'],
'Match image aspect ratio (Midjourney only)':['Usar la proporción de la imagen (solo Midjourney)','Reprendre le format de l\u2019image (Midjourney uniquement)','Seitenverhältnis des Bildes übernehmen (nur Midjourney)','Usar a proporção da imagem (somente Midjourney)','Usa le proporzioni dell\u2019immagine (solo Midjourney)','Beeldverhouding van de afbeelding gebruiken (alleen Midjourney)'],
'Your extra details (optional, not detected by AI)':['Tus detalles adicionales (opcional, no detectados por la IA)','Vos détails supplémentaires (facultatif, non détectés par l\u2019IA)','Deine zusätzlichen Details (optional, von der KI nicht erkannt)','Seus detalhes extras (opcional, não detectados pela IA)','I tuoi dettagli extra (facoltativo, non rilevati dall\u2019IA)','Je extra details (optioneel, niet door AI herkend)'],
'For example: warmer light, plain background':['Por ejemplo: luz más cálida, fondo liso','Par exemple : lumière plus chaude, fond uni','Zum Beispiel: wärmeres Licht, schlichter Hintergrund','Por exemplo: luz mais quente, fundo liso','Ad esempio: luce più calda, sfondo semplice','Bijvoorbeeld: warmer licht, effen achtergrond'],
'Preview':['Vista previa','Aperçu','Vorschau','Pré-visualização','Anteprima','Voorbeeld'],
'Your image':['Tu imagen','Votre image','Dein Bild','Sua imagem','La tua immagine','Je afbeelding'],
'Your image preview appears here':['La vista previa de tu imagen aparece aquí','L\u2019aperçu de votre image apparaît ici','Die Vorschau deines Bildes erscheint hier','A pré-visualização da sua imagem aparece aqui','L\u2019anteprima della tua immagine appare qui','Het voorbeeld van je afbeelding verschijnt hier'],
'Prompt format':['Formato del prompt','Format du prompt','Prompt-Format','Formato do prompt','Formato del prompt','Promptformaat'],
'General':['General','Général','Allgemein','Geral','Generale','Algemeen'],
'One clear prompt':['Un prompt claro','Un prompt clair','Ein klarer Prompt','Um prompt claro','Un prompt chiaro','Eén duidelijke prompt'],
'Structured':['Estructurado','Structuré','Strukturiert','Estruturado','Strutturato','Gestructureerd'],
'Sections to edit':['Secciones editables','Sections à modifier','Abschnitte zum Bearbeiten','Seções para editar','Sezioni da modificare','Secties om te bewerken'],
'Graphic Design':['Diseño gráfico','Design graphique','Grafikdesign','Design gráfico','Design grafico','Grafisch ontwerp'],
'Design framing':['Enfoque de diseño','Cadrage design','Design-Rahmung','Enquadramento de design','Impostazione di design','Ontwerpkader'],
'JSON':['JSON','JSON','JSON','JSON','JSON','JSON'],
'Machine readable':['Legible por máquinas','Lisible par machine','Maschinenlesbar','Legível por máquina','Leggibile dalle macchine','Machineleesbaar'],
'Natural paragraph':['Párrafo natural','Paragraphe naturel','Natürlicher Absatz','Parágrafo natural','Paragrafo naturale','Natuurlijke alinea'],
'With parameters':['Con parámetros','Avec paramètres','Mit Parametern','Com parâmetros','Con parametri','Met parameters'],
'Generate prompt':['Generar prompt','Générer le prompt','Prompt erstellen','Gerar prompt','Genera prompt','Prompt genereren'],
'Pick an image to start.':['Elige una imagen para empezar.','Choisissez une image pour commencer.','Wähle ein Bild, um zu starten.','Escolha uma imagem para começar.','Scegli un\u2019immagine per iniziare.','Kies een afbeelding om te beginnen.'],
'Your editable prompt':['Tu prompt editable','Votre prompt modifiable','Dein bearbeitbarer Prompt','Seu prompt editável','Il tuo prompt modificabile','Je bewerkbare prompt'],
'Copy prompt':['Copiar prompt','Copier le prompt','Prompt kopieren','Copiar prompt','Copia prompt','Prompt kopiëren'],
'Copied':['Copiado','Copié','Kopiert','Copiado','Copiato','Gekopieerd'],
'Select and copy manually':['Selecciona y copia manualmente','Sélectionnez et copiez manuellement','Manuell markieren und kopieren','Selecione e copie manualmente','Seleziona e copia manualmente','Selecteer en kopieer handmatig'],
'Download .txt':['Descargar .txt','Télécharger en .txt','.txt herunterladen','Baixar .txt','Scarica .txt','.txt downloaden'],
'Text to Prompt composer':['Compositor de texto a prompt','Compositeur de texte vers prompt','Text-zu-Prompt-Composer','Compositor de texto para prompt','Compositore da testo a prompt','Tekst-naar-prompt-samensteller'],
'This composer builds a prompt from your own words using fixed templates. No AI is involved and nothing leaves your browser.':['Este compositor crea un prompt con tus propias palabras usando plantillas fijas. No interviene ninguna IA y nada sale de tu navegador.','Ce compositeur crée un prompt à partir de vos propres mots avec des modèles fixes. Aucune IA n\u2019est utilisée et rien ne quitte votre navigateur.','Dieser Composer baut aus deinen eigenen Worten mit festen Vorlagen einen Prompt. Es ist keine KI beteiligt und nichts verlässt deinen Browser.','Este compositor cria um prompt com as suas próprias palavras usando modelos fixos. Nenhuma IA é usada e nada sai do seu navegador.','Questo compositore crea un prompt con le tue parole usando modelli fissi. Non interviene nessuna IA e nulla lascia il tuo browser.','Deze samensteller bouwt een prompt van je eigen woorden met vaste sjablonen. Er komt geen AI aan te pas en er verlaat niets je browser.'],
'Subject':['Sujeto','Sujet','Motiv','Assunto','Soggetto','Onderwerp'],
'For example: a fox reading a book':['Por ejemplo: un zorro leyendo un libro','Par exemple : un renard qui lit un livre','Zum Beispiel: ein Fuchs, der ein Buch liest','Por exemplo: uma raposa lendo um livro','Ad esempio: una volpe che legge un libro','Bijvoorbeeld: een vos die een boek leest'],
'Style (optional)':['Estilo (opcional)','Style (facultatif)','Stil (optional)','Estilo (opcional)','Stile (facoltativo)','Stijl (optioneel)'],
'No style':['Sin estilo','Aucun style','Kein Stil','Sem estilo','Nessuno stile','Geen stijl'],
'Mood (optional)':['Ambiente (opcional)','Ambiance (facultatif)','Stimmung (optional)','Clima (opcional)','Atmosfera (facoltativo)','Sfeer (optioneel)'],
'No mood':['Sin ambiente','Aucune ambiance','Keine Stimmung','Sem clima','Nessuna atmosfera','Geen sfeer'],
'Calm':['Tranquilo','Calme','Ruhig','Calmo','Calmo','Rustig'],
'Dramatic':['Dramático','Dramatique','Dramatisch','Dramático','Drammatico','Dramatisch'],
'Playful':['Juguetón','Ludique','Verspielt','Divertido','Giocoso','Speels'],
'Mysterious':['Misterioso','Mystérieux','Geheimnisvoll','Misterioso','Misterioso','Mysterieus'],
'Extra details (optional)':['Detalles adicionales (opcional)','Détails supplémentaires (facultatif)','Zusätzliche Details (optional)','Detalhes extras (opcional)','Dettagli extra (facoltativo)','Extra details (optioneel)'],
'For example: soft morning light, forest background':['Por ejemplo: luz suave de mañana, fondo de bosque','Par exemple : douce lumière du matin, forêt en arrière-plan','Zum Beispiel: weiches Morgenlicht, Waldhintergrund','Por exemplo: luz suave da manhã, fundo de floresta','Ad esempio: morbida luce del mattino, sfondo di bosco','Bijvoorbeeld: zacht ochtendlicht, bos op de achtergrond'],
'Build prompt':['Crear prompt','Créer le prompt','Prompt bauen','Montar prompt','Crea prompt','Prompt maken'],
'Your prompt':['Tu prompt','Votre prompt','Dein Prompt','Seu prompt','Il tuo prompt','Je prompt'],
'Portrait':['Retrato','Portrait','Porträt','Retrato','Ritratto','Portret'],
'Landscape':['Paisaje','Paysage','Landschaft','Paisagem','Paesaggio','Landschap'],
'Product':['Producto','Produit','Produkt','Produto','Prodotto','Product'],
'Character':['Personaje','Personnage','Figur','Personagem','Personaggio','Personage'],
'A thoughtful older sailor, weathered skin, soft window light, muted blue tones.':['Un marinero mayor y pensativo, piel curtida, luz suave de ventana, tonos azules apagados.','Un vieux marin pensif, peau burinée, douce lumière de fenêtre, tons bleus sourds.','Ein nachdenklicher älterer Seemann, wettergegerbte Haut, weiches Fensterlicht, gedämpfte Blautöne.','Um marinheiro idoso e pensativo, pele curtida, luz suave de janela, tons de azul suaves.','Un anziano marinaio pensieroso, pelle segnata dal tempo, luce morbida di finestra, toni di blu tenui.','Een bedachtzame oudere zeeman, door weer en wind getekende huid, zacht raamlicht, gedempte blauwtinten.'],
'A quiet mountain lake at dawn, low mist, pine trees reflected in still water.':['Un tranquilo lago de montaña al amanecer, niebla baja, pinos reflejados en el agua quieta.','Un lac de montagne paisible à l\u2019aube, brume basse, pins reflétés dans l\u2019eau immobile.','Ein ruhiger Bergsee im Morgengrauen, tiefer Nebel, Kiefern spiegeln sich im stillen Wasser.','Um lago de montanha tranquilo ao amanhecer, névoa baixa, pinheiros refletidos na água parada.','Un tranquillo lago di montagna all\u2019alba, foschia bassa, pini riflessi nell\u2019acqua ferma.','Een rustig bergmeer bij zonsopgang, lage mist, dennenbomen weerspiegeld in stil water.'],
'A ceramic coffee cup on a wooden table, steam rising, shallow depth of field.':['Una taza de café de cerámica sobre una mesa de madera, vapor ascendente, poca profundidad de campo.','Une tasse à café en céramique sur une table en bois, vapeur qui monte, faible profondeur de champ.','Eine Keramik-Kaffeetasse auf einem Holztisch, aufsteigender Dampf, geringe Schärfentiefe.','Uma xícara de café de cerâmica sobre uma mesa de madeira, vapor subindo, pouca profundidade de campo.','Una tazza di caffè in ceramica su un tavolo di legno, vapore che sale, profondità di campo ridotta.','Een keramische koffiekop op een houten tafel, opstijgende stoom, geringe scherptediepte.'],
'A small robot gardener watering plants in a sunlit greenhouse, 3D render.':['Un pequeño robot jardinero regando plantas en un invernadero soleado, render 3D.','Un petit robot jardinier arrosant des plantes dans une serre ensoleillée, rendu 3D.','Ein kleiner Gärtner-Roboter gießt Pflanzen in einem sonnigen Gewächshaus, 3D-Rendering.','Um pequeno robô jardineiro regando plantas em uma estufa ensolarada, render 3D.','Un piccolo robot giardiniere che annaffia le piante in una serra soleggiata, render 3D.','Een kleine tuinier-robot die planten water geeft in een zonnige kas, 3D-render.'],
'Image to Prompt for Midjourney':['Imagen a prompt para Midjourney','Image vers prompt pour Midjourney','Bild zu Prompt für Midjourney','Imagem para prompt para Midjourney','Immagine in prompt per Midjourney','Afbeelding naar prompt voor Midjourney'],
'Image to Prompt for Stable Diffusion':['Imagen a prompt para Stable Diffusion','Image vers prompt pour Stable Diffusion','Bild zu Prompt für Stable Diffusion','Imagem para prompt para Stable Diffusion','Immagine in prompt per Stable Diffusion','Afbeelding naar prompt voor Stable Diffusion'],
'AI Image Description':['Descripción de imágenes con IA','Description d\u2019image par IA','KI-Bildbeschreibung','Descrição de imagem com IA','Descrizione di immagini con IA','AI-afbeeldingsbeschrijving'],
'Private Image to Prompt':['Imagen a prompt privado','Image vers prompt en privé','Bild zu Prompt, privat','Imagem para prompt com privacidade','Immagine in prompt privato','Afbeelding naar prompt, privé'],
'Free. 5 prompts per UTC day in this browser, using a browser-only counter, not an account. The first AI run downloads a large model file; use Wi-Fi if your data is limited.':['Gratis. 5 prompts por día UTC en este navegador, con un contador solo del navegador, sin cuenta. La primera ejecución de IA descarga un archivo de modelo grande; usa Wi-Fi si tus datos son limitados.','Gratuit. 5 prompts par jour UTC dans ce navigateur, avec un compteur local au navigateur, sans compte. La première exécution de l\u2019IA télécharge un gros fichier de modèle ; utilisez le Wi-Fi si vos données sont limitées.','Kostenlos. 5 Prompts pro UTC-Tag in diesem Browser, mit einem Zähler nur im Browser, ohne Konto. Beim ersten KI-Lauf wird eine große Modelldatei geladen; nutze WLAN, wenn dein Datenvolumen knapp ist.','Grátis. 5 prompts por dia UTC neste navegador, com um contador apenas no navegador, sem conta. A primeira execução da IA baixa um arquivo de modelo grande; use Wi-Fi se seus dados forem limitados.','Gratis. 5 prompt al giorno UTC in questo browser, con un contatore solo nel browser, senza account. La prima esecuzione dell\u2019IA scarica un file di modello grande; usa il Wi-Fi se i tuoi dati sono limitati.','Gratis. 5 prompts per UTC-dag in deze browser, met een teller alleen in de browser, zonder account. De eerste AI-run downloadt een groot modelbestand; gebruik wifi als je databundel beperkt is.'],
'PromptPic. Prompts are a starting point; edit them to taste.':['PromptPic. Los prompts son un punto de partida; edítalos a tu gusto.','PromptPic. Les prompts sont un point de départ ; modifiez-les à votre goût.','PromptPic. Prompts sind ein Ausgangspunkt; passe sie nach Belieben an.','PromptPic. Os prompts são um ponto de partida; edite-os ao seu gosto.','PromptPic. I prompt sono un punto di partenza; modificali a piacere.','PromptPic. Prompts zijn een startpunt; pas ze naar smaak aan.'],
'Write your note, then send it with your mail app. Nothing is sent automatically.':['Escribe tu nota y envíala con tu app de correo. No se envía nada automáticamente.','Écrivez votre message, puis envoyez-le avec votre application de messagerie. Rien n\u2019est envoyé automatiquement.','Schreibe deine Nachricht und sende sie mit deiner Mail-App. Es wird nichts automatisch gesendet.','Escreva sua nota e envie com o seu app de e-mail. Nada é enviado automaticamente.','Scrivi il tuo messaggio e invialo con la tua app di posta. Non viene inviato nulla automaticamente.','Schrijf je bericht en verstuur het met je mailapp. Er wordt niets automatisch verzonden.'],
'What worked, what did not?':['¿Qué funcionó y qué no?','Qu\u2019est-ce qui a marché, qu\u2019est-ce qui n\u2019a pas marché ?','Was hat funktioniert, was nicht?','O que funcionou e o que não funcionou?','Cosa ha funzionato e cosa no?','Wat werkte wel en wat niet?'],
'Open mail app':['Abrir app de correo','Ouvrir l\u2019application de messagerie','Mail-App öffnen','Abrir app de e-mail','Apri app di posta','Mailapp openen'],
'Close':['Cerrar','Fermer','Schließen','Fechar','Chiudi','Sluiten'],
'Write a subject first':['Escribe primero un sujeto','Écrivez d\u2019abord un sujet','Schreibe zuerst ein Motiv','Escreva primeiro um assunto','Scrivi prima un soggetto','Schrijf eerst een onderwerp'],
'Write your note first':['Escribe primero tu nota','Écrivez d\u2019abord votre message','Schreibe zuerst deine Nachricht','Escreva primeiro sua nota','Scrivi prima il tuo messaggio','Schrijf eerst je bericht'],
'Done.':['Listo.','Terminé.','Fertig.','Pronto.','Fatto.','Klaar.'],
'Choose an image file.':['Elige un archivo de imagen.','Choisissez un fichier image.','Wähle eine Bilddatei.','Escolha um arquivo de imagem.','Scegli un file immagine.','Kies een afbeeldingsbestand.'],
'Choose an image smaller than 20 MB.':['Elige una imagen de menos de 20 MB.','Choisissez une image de moins de 20 Mo.','Wähle ein Bild unter 20 MB.','Escolha uma imagem com menos de 20 MB.','Scegli un\u2019immagine inferiore a 20 MB.','Kies een afbeelding kleiner dan 20 MB.'],
'Loading image from URL...':['Cargando imagen desde la URL...','Chargement de l\u2019image depuis l\u2019URL...','Bild wird von der URL geladen...','Carregando imagem da URL...','Caricamento dell\u2019immagine dall\u2019URL...','Afbeelding laden van de URL...'],
'Analyzing with Cloud AI...':['Analizando con la IA en la nube...','Analyse avec l\u2019IA cloud...','Analyse mit Cloud-KI...','Analisando com a IA na nuvem...','Analisi con l\u2019IA cloud...','Analyseren met cloud-AI...'],
'Loading detailed model. Large download, please wait...':['Cargando el modelo detallado. Descarga grande, espera un momento...','Chargement du modèle détaillé. Gros téléchargement, patientez...','Detailliertes Modell wird geladen. Großer Download, bitte warten...','Carregando o modelo detalhado. Download grande, aguarde...','Caricamento del modello dettagliato. Download grande, attendi...','Gedetailleerd model laden. Grote download, even geduld...'],
'Analyzing image in detail...':['Analizando la imagen en detalle...','Analyse détaillée de l\u2019image...','Bild wird im Detail analysiert...','Analisando a imagem em detalhe...','Analisi dettagliata dell\u2019immagine...','Afbeelding in detail analyseren...'],
'Loading quick model...':['Cargando el modelo rápido...','Chargement du modèle rapide...','Schnelles Modell wird geladen...','Carregando o modelo rápido...','Caricamento del modello veloce...','Snel model laden...'],
'Analyzing image...':['Analizando la imagen...','Analyse de l\u2019image...','Bild wird analysiert...','Analisando a imagem...','Analisi dell\u2019immagine...','Afbeelding analyseren...'],
'Daily free limit reached. Come back tomorrow.':['Se alcanzó el límite gratuito diario. Vuelve mañana.','Limite gratuit quotidien atteint. Revenez demain.','Das tägliche Gratis-Limit ist erreicht. Komm morgen wieder.','Limite gratuito diário atingido. Volte amanhã.','Limite gratuito giornaliero raggiunto. Torna domani.','Dagelijkse gratis limiet bereikt. Kom morgen terug.']
};
var P=[
[/^(\d+) words, (\d+) characters$/,['$1 palabras, $2 caracteres','$1 mots, $2 caractères','$1 Wörter, $2 Zeichen','$1 palavras, $2 caracteres','$1 parole, $2 caratteri','$1 woorden, $2 tekens']],
[/^(\d+) free prompts left today$/,['$1 prompts gratis restantes hoy','$1 prompts gratuits restants aujourd\u2019hui','Heute noch $1 kostenlose Prompts','$1 prompts grátis restantes hoje','$1 prompt gratuiti rimasti oggi','Nog $1 gratis prompts vandaag']],
[/^Downloading AI model: (.*)$/,['Descargando el modelo de IA: $1','Téléchargement du modèle d\u2019IA : $1','KI-Modell wird heruntergeladen: $1','Baixando o modelo de IA: $1','Download del modello IA: $1','AI-model downloaden: $1']],
[/^Analysis failed\. Try Quick AI, a smaller JPG\/PNG, or a newer browser\.(.*)$/,['El análisis falló. Prueba la IA rápida, un JPG/PNG más pequeño o un navegador más reciente.$1','L\u2019analyse a échoué. Essayez l\u2019IA rapide, un JPG/PNG plus petit ou un navigateur plus récent.$1','Analyse fehlgeschlagen. Probiere die schnelle KI, ein kleineres JPG/PNG oder einen neueren Browser.$1','A análise falhou. Tente a IA rápida, um JPG/PNG menor ou um navegador mais recente.$1','Analisi non riuscita. Prova l\u2019IA veloce, un JPG/PNG più piccolo o un browser più recente.$1','Analyse mislukt. Probeer de snelle AI, een kleinere JPG/PNG of een nieuwere browser.$1']]
];
function idx(l){return LANGS.indexOf(l)-1}
function tr(s,l){var i=idx(l);if(i<0)return null;var e=T[s];if(e)return e[i];for(var k=0;k<P.length;k++){if(P[k][0].test(s))return s.replace(P[k][0],P[k][1][i])}return null}
var lang='en',recs=new Map(),SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1};
function textNode(n){
 var v=n.nodeValue,r=recs.get(n);if(r&&v===r.cur)return;
 var t=v.trim();if(!t)return;
 var out=lang==='en'?null:tr(t,lang);
 if(!out){if(r)recs.delete(n);if(lang!=='en')recs.set(n,{en:v,cur:v});return}
 var m=v.match(/^(\s*)[\s\S]*?(\s*)$/),nv=m[1]+out+m[2];
 recs.set(n,{en:v,cur:nv});n.nodeValue=nv}
function walk(root){
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentNode&&SKIP[n.parentNode.nodeName]?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),n,list=[];
 while((n=w.nextNode()))list.push(n);list.forEach(textNode)}
var ATTR=['placeholder','title','aria-label'];
function attrs(){
 document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function(el){
  ATTR.forEach(function(a){
   if(!el.hasAttribute(a))return;
   var k='data-en-'+a;if(!el.hasAttribute(k))el.setAttribute(k,el.getAttribute(a));
   var en=el.getAttribute(k),out=lang==='en'?en:(tr(en,lang)||en);el.setAttribute(a,out)})})}
function apply(l){
 lang=l;document.documentElement.lang=l;
 if(l==='en'){recs.forEach(function(r,n){if(n.isConnected)n.nodeValue=r.en});recs.clear()}
 else{recs.forEach(function(r,n){if(n.isConnected&&n.nodeValue===r.cur)n.nodeValue=r.en});recs.clear();walk(document.body)}
 attrs();var s=document.getElementById('lang');if(s)s.value=l}
function init(){
 // keep option values in English so generated prompts never change with the UI language
 document.querySelectorAll('select option:not([value])').forEach(function(o){o.setAttribute('value',o.textContent)});
 var cur=document.documentElement.lang||'en';if(LANGS.indexOf(cur)<0)cur='en';
 var s=document.getElementById('lang');
 var LIVE={en:1,es:1,fr:1,de:1};
 if(s)s.addEventListener('change',function(){var l=s.value;if(LIVE[l]){location.href=(l==='en'?'/':'/'+l+'/')}else{apply(l)}});
 new MutationObserver(function(ms){if(lang==='en')return;ms.forEach(function(m){
  if(m.type==='characterData'&&m.target.nodeType===3)textNode(m.target);
  m.addedNodes&&m.addedNodes.forEach(function(n){if(n.nodeType===3)textNode(n);else if(n.nodeType===1)walk(n)})})}).observe(document.body,{childList:true,subtree:true,characterData:true});
 apply(cur)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
