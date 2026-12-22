/* =====================================================================
   CARTE DE LA PIZZERIA « COULEUR D'ITALIE »
   ---------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour changer la carte.

   Pour changer un prix : trouvez le plat (Ctrl+F dans votre éditeur),
   changez le nombre, enregistrez, puis rechargez la page.

   Règles simples :
   - Les prix s'écrivent avec un POINT : 12.50 (et pas 12,50).
   - Pizzas : [petite, grande, géante]  ou  [24 cm, 30 cm] côté sur place.
     Mettez null quand une taille n'existe pas (ex. Calzone).
   - Plusieurs prix avec un nom : { "1/4": 3.00, "1/2": 5.00 }
   - vege: true  => la pizza apparaît avec le filtre « Végétarien ».
   - icone : le petit dessin (emoji) affiché à côté de la catégorie.
   - Gardez bien les guillemets " " et les virgules en fin de ligne.
   ===================================================================== */

const RESTAURANT = {
  nom: "Couleur d'Italie",
  sousTitre: "Pizzeria",
  telephone: "05 61 26 42 56",
  adresse: "Centre commercial Clos Jacquin, rue du Gl Giraud, 31200 Toulouse",
  horaires: [
    "Ouvert 7j/7 sauf dimanche midi",
    "11h30 – 14h30 et 18h30 – 22h30"
  ],
  infos: [
    "Sur place ou à emporter",
    "Salle climatisée et terrasse",
    "Pâte à pizza faite maison tous les jours",
    "Halal sur demande"
  ],
  nouveau: "Nouveau : plat du jour à emporter ou en livraison"
};

const CARTE = {

  /* ===================== CÔTÉ À EMPORTER ===================== */
  emporter: [
    {
      titre: "Formules",
      icone: "🎁",
      plats: [
        { nom: "2 pizzas grandes (30 cm)", prix: 24.00 },
        { nom: "2 pizzas géantes (40 cm)", prix: 30.00 }
      ]
    },
    {
      titre: "Pizzas",
      icone: "🍕",
      pizzas: true,
      tailles: ["Petite 24 cm", "Grande 30 cm", "Géante 40 cm"],
      plats: [
        { nom: "Regina",        description: "tomate, jambon, emmental, olives", prix: [10.00, 12.50, 15.50] },
        { nom: "Royale",        description: "tomate, jambon, champignons, emmental, olives", prix: [10.50, 13.00, 16.00] },
        { nom: "Romaine",       description: "tomate, jambon, oeuf, emmental, olives", prix: [10.50, 13.00, 16.00] },
        { nom: "Calzone",       description: "tomate, jambon, champignons, oeuf, emmental (chausson)", prix: [null, 13.00, 16.00] },
        { nom: "Paysanne",      description: "crème fraîche, oignon, lardons, emmental, olives", prix: [10.50, 13.00, 16.00] },
        { nom: "Ninie",         description: "crème fraîche, oignon, jambon, emmental, olives", prix: [10.50, 13.00, 16.00] },
        { nom: "Forestière",    description: "tomate, champignons, ail, persil, emmental, olives", prix: [10.00, 13.50, 15.50], vege: true },
        { nom: "Provençale",    description: "tomate, champignons, poivron, aubergine, emmental, olives", prix: [11.00, 13.50, 16.50], vege: true },
        { nom: "Margarita",     description: "tomate, emmental, olives", prix: [10.00, 11.50, 14.50], vege: true },
        { nom: "Artichaut",     description: "tomate, artichaut, poivron, champignons, emmental, olives", prix: [11.00, 13.50, 16.50], vege: true },
        { nom: "Roquefort",     description: "crème fraîche, roquefort, noix, emmental, olives", prix: [11.00, 13.50, 16.50], vege: true },
        { nom: "Romano",        description: "crème fraîche, chèvre, champignons, emmental, olives", prix: [11.00, 13.50, 16.50], vege: true },
        { nom: "3 Fromages",    description: "crème fraîche, reblochon, mozzarella, emmental, olives", prix: [11.00, 13.50, 16.50], vege: true },
        { nom: "4 Fromages",    description: "crème fraîche, roquefort, mozzarella, chèvre, emmental, olives", prix: [11.50, 14.00, 17.00], vege: true },
        { nom: "Savoyarde",     description: "crème fraîche, pommes de terre, oignon, lardons, reblochon, emmental, olives", prix: [12.00, 14.50, 17.50] },
        { nom: "Seguin",        description: "crème fraîche, chèvre, miel, emmental, olives", prix: [11.00, 13.50, 16.50], vege: true },
        { nom: "Antonio",       description: "crème fraîche, chèvre, jambon, oignon, emmental, olives", prix: [11.00, 13.50, 16.50] },
        { nom: "Sicilienne",    description: "tomate, anchois, oignon, emmental, olives", prix: [10.00, 12.50, 15.50] },
        { nom: "Napolitano",    description: "tomate, anchois, câpres, emmental, olives", prix: [10.50, 13.00, 16.00] },
        { nom: "Pétoncle",      description: "crème fraîche, tomate, noix de pétoncles, ail, persil, emmental, olives", prix: [12.00, 14.50, 17.50] },
        { nom: "Thon",          description: "tomate, thon, oignon, emmental, olives", prix: [10.50, 13.00, 16.00] },
        { nom: "Fruits de mer", description: "tomate, crème fraîche, fruits de mer, ail, persil, emmental, olives", prix: [11.50, 14.00, 17.00] },
        { nom: "Saumon",        description: "crème fraîche, tomate, saumon fumé, emmental, olives", prix: [11.00, 13.50, 16.50] },
        { nom: "Gersoise",      description: "crème fraîche, pomme de terre, oignon, gésiers, emmental, olives", prix: [11.50, 14.00, 17.00] },
        { nom: "Chorizo",       description: "tomate, chorizo, poivron, emmental, olives", prix: [10.50, 13.00, 16.00] },
        { nom: "Orientale",     description: "tomate, oignon, poivron, merguez, emmental, olives", prix: [10.50, 13.00, 16.00] },
        { nom: "Alsacienne",    description: "crème fraîche, oignon, lardons, pomme de terre, emmental, olives", prix: [11.50, 14.00, 17.00] },
        { nom: "Indienne",      description: "crème fraîche, curry, oignon, poulet, emmental, olives", prix: [11.50, 14.00, 17.00] },
        { nom: "Hawaïenne",     description: "crème fraîche, poulet, ananas, emmental, olives", prix: [11.50, 14.00, 17.00] },
        { nom: "Escargotine",   description: "tomate, escargots, champignons, beurre persillé, emmental, olives", prix: [11.50, 14.00, 17.00] },
        { nom: "Bolognaise",    description: "tomate, bœuf haché, oignon, oeuf, emmental, olives", prix: [11.50, 14.00, 17.00] },
        { nom: "Parmentière",   description: "crème fraîche, bœuf haché, pomme de terre, oignon, emmental, olives", prix: [11.50, 14.00, 17.00] },
        { nom: "Fermière",      description: "crème fraîche, oignon, poivron, poulet, emmental, olives", prix: [11.50, 14.00, 17.00] },
        { nom: "Kebab",         description: "crème fraîche, oignon, kebab, emmental, olives", prix: [11.50, 14.00, 17.00] },
        { nom: "Gasconne",      description: "crème fraîche, pomme de terre, magret fumé, lardons, ail, persil, emmental, olives", prix: [11.50, 14.00, 17.00] },
        { nom: "Pizza du chef", description: "à vous de choisir… 6 ingrédients maximum", prix: [13.00, 15.50, 18.50] },
        { nom: "Plaque à pizza", description: "apéros, soirées, anniversaires", prix: 28.50 }
      ]
    },
    {
      titre: "Croques & petites faims",
      icone: "🥪",
      plats: [
        { nom: "Croque monsieur", prix: 4.00 },
        { nom: "Croque madame", prix: 4.50 },
        { nom: "Croque saumon", prix: 4.50 },
        { nom: "Croque chèvre", prix: 4.50 },
        { nom: "Croque roquefort", prix: 4.50 },
        { nom: "Nems maison poulet Vache qui rit", description: "l'unité", prix: 1.50 },
        { nom: "Tenders de poulet maison", description: "l'unité", prix: 1.50 },
        { nom: "Tarte au Daim", prix: 3.00 }
      ]
    },
    {
      titre: "Boissons",
      icone: "🥤",
      plats: [
        { nom: "Soda, jus de fruits 33 cl", prix: 1.50 },
        { nom: "Soda 1,5 L", prix: 3.50 },
        { nom: "Bière 33 cl", prix: 3.00 },
        { nom: "Vin rouge ou rosé 75 cl", prix: 9.00 },
        { nom: "Eau 50 cl", prix: 1.00 }
      ]
    }
  ],

  /* ====================== CÔTÉ SUR PLACE ====================== */
  surPlace: [
    {
      titre: "Formules midi « éco »",
      icone: "☀️",
      note: "Du lundi au samedi. Plat : steak ou escalope de poulet au choix.",
      plats: [
        { nom: "Salade verte + pizza Ø24 + café", prix: 13.00 },
        { nom: "Salade au choix (hors salade LOLO) + dessert OU café gourmand", prix: 13.00 },
        { nom: "Pizza Ø24 + dessert, OU plat + dessert, OU plat + 1/4 vin + café", prix: 16.00 },
        { nom: "Salade verte + 1/4 vin + pizza Ø24 OU plat + dessert + café", prix: 17.50 },
        { nom: "Salade au choix + pizza Ø24 OU plat + dessert OU café gourmand", prix: 17.50 }
      ]
    },
    {
      titre: "Formules midi « duo »",
      icone: "🍽️",
      note: "Du lundi au samedi.",
      plats: [
        { nom: "Croque et salade composée", description: "croque monsieur uniquement, +0,50 € pour les autres", prix: 11.50 },
        { nom: "Omelette et salade composée", prix: 11.50 },
        { nom: "1/2 pizza Ø30 et salade composée", prix: 14.00 }
      ]
    },
    {
      titre: "Pizzas",
      icone: "🍕",
      pizzas: true,
      tailles: ["24 cm", "30 cm"],
      groupes: [
        {
          titre: "Les traditionnelles",
          plats: [
            { nom: "Regina",   description: "tomate, jambon, emmental, olives", prix: [11.00, 14.00] },
            { nom: "Royale",   description: "tomate, jambon, champignons, emmental, olives", prix: [12.00, 14.00] },
            { nom: "Romaine",  description: "tomate, jambon, oeuf, emmental, olives", prix: [11.50, 14.00] },
            { nom: "Calzone",  description: "tomate, jambon, champignons, oeuf, emmental (chausson)", prix: [null, 14.00] },
            { nom: "Paysanne", description: "crème fraîche, oignon, lardons, emmental, olives", prix: [11.50, 14.00] },
            { nom: "Ninie",    description: "crème fraîche, oignon, jambon, emmental, olives", prix: [11.50, 14.00] }
          ]
        },
        {
          titre: "Les végétariennes",
          plats: [
            { nom: "Forestière", description: "tomate, champignons, ail, persil, emmental, olives", prix: [11.00, 13.50], vege: true },
            { nom: "Provençale", description: "tomate, champignons, poivron, aubergine, emmental, olives", prix: [12.00, 14.50], vege: true },
            { nom: "Margarita",  description: "tomate, emmental, olives", prix: [10.00, 12.50], vege: true },
            { nom: "Artichaut",  description: "tomate, artichaut, poivron, champignons, emmental, olives", prix: [11.50, 14.00], vege: true }
          ]
        },
        {
          titre: "Les fromagères",
          plats: [
            { nom: "Roquefort",  description: "crème fraîche, roquefort, noix, emmental, olives", prix: [12.00, 14.50], vege: true },
            { nom: "Romano",     description: "crème fraîche, chèvre, champignons, emmental, olives", prix: [12.00, 14.50], vege: true },
            { nom: "3 Fromages", description: "crème fraîche, reblochon, mozzarella, emmental, olives", prix: [12.00, 14.50], vege: true },
            { nom: "4 Fromages", description: "crème fraîche, roquefort, mozzarella, chèvre, emmental, olives", prix: [12.50, 15.00], vege: true },
            { nom: "Savoyarde",  description: "crème fraîche, pommes de terre, oignon, lardons, reblochon, emmental, olives", prix: [13.00, 15.50] },
            { nom: "Seguin",     description: "crème fraîche, chèvre, miel, emmental, olives", prix: [12.00, 14.50], vege: true },
            { nom: "Antonio",    description: "crème fraîche, chèvre, jambon, oignon, emmental, olives", prix: [12.00, 14.50] }
          ]
        },
        {
          titre: "Les pizzas de la mer",
          plats: [
            { nom: "Sicilienne",    description: "tomate, anchois, oignon, emmental, olives", prix: [11.50, 14.00] },
            { nom: "Napolitano",    description: "tomate, anchois, câpres, emmental, olives", prix: [11.00, 13.50] },
            { nom: "Pétoncle",      description: "crème fraîche, tomate, noix de pétoncles, ail, persil, emmental, olives", prix: [13.00, 15.50] },
            { nom: "Thon",          description: "tomate, thon, oignon, emmental, olives", prix: [11.50, 14.00] },
            { nom: "Fruits de mer", description: "tomate, crème fraîche, fruits de mer, ail, persil, emmental, olives", prix: [12.50, 15.00] },
            { nom: "Saumon",        description: "crème fraîche, tomate, saumon fumé, emmental, olives", prix: [12.00, 14.50] }
          ]
        },
        {
          titre: "Les spéciales",
          plats: [
            { nom: "Gersoise",    description: "crème fraîche, pomme de terre, oignon, gésiers, emmental, olives", prix: [12.50, 15.00] },
            { nom: "Chorizo",     description: "tomate, chorizo, poivron, emmental, olives", prix: [11.50, 14.50] },
            { nom: "Orientale",   description: "tomate, oignon, poivron, merguez, emmental, olives", prix: [11.50, 14.00] },
            { nom: "Alsacienne",  description: "crème fraîche, oignon, lardons, pomme de terre, emmental, olives", prix: [12.50, 15.00] },
            { nom: "Indienne",    description: "crème fraîche, curry, oignon, poulet, emmental, olives", prix: [12.50, 15.00] },
            { nom: "Hawaïenne",   description: "crème fraîche, poulet, ananas, emmental, olives", prix: [12.50, 15.00] },
            { nom: "Bolognaise",  description: "tomate, bœuf haché, oignon, oeuf, emmental, olives", prix: [12.50, 15.00] },
            { nom: "Parmentière", description: "crème fraîche, bœuf haché, pomme de terre, oignon, emmental, olives", prix: [12.50, 15.00] },
            { nom: "Fermière",    description: "crème fraîche, oignon, poivron, poulet, emmental, olives", prix: [12.50, 15.00] },
            { nom: "Kebab",       description: "crème fraîche, oignon, kebab, emmental, olives", prix: [12.50, 15.00] },
            { nom: "Gasconne",    description: "crème fraîche, pomme de terre, magret fumé, lardons, ail, persil, emmental, olives", prix: [12.50, 15.00] }
          ]
        }
      ]
    },
    {
      titre: "Salades",
      icone: "🥗",
      plats: [
        { nom: "Salade verte", prix: 4.50 },
        { nom: "Salade composée", description: "salade verte, tomate, oeuf, thon, oignon", prix: 10.00 },
        { nom: "Salade de chèvre chaud", prix: 10.50 },
        { nom: "Salade César", description: "salade, tomates, parmesan, tenders de poulet maison", prix: 12.00 },
        { nom: "Salade gersoise", description: "salade verte, gésiers, magret fumé", prix: 12.00 },
        { nom: "Salade de nems", description: "poulet, kiri", prix: 12.00 },
        { nom: "Salade LOLO", description: "salade, tomate, oeuf, 2 tenders maison, 1 nem maison", prix: 12.50 }
      ]
    },
    {
      titre: "Entrées",
      icone: "🥟",
      plats: [
        { nom: "Nems poulet Vache qui rit", description: "l'unité", prix: 2.00 },
        { nom: "Tenders de poulet", description: "l'unité", prix: 2.00 },
        { nom: "Portion de frites maison", description: "et sa mayonnaise maison", prix: 4.00 }
      ]
    },
    {
      titre: "Croques",
      icone: "🥪",
      note: "Supplément salade verte : +2,50 €",
      plats: [
        { nom: "Croque monsieur", prix: 4.00 },
        { nom: "Croque madame / saumon / chèvre / roquefort", prix: 4.50 }
      ]
    },
    {
      titre: "Omelettes",
      icone: "🍳",
      note: "Supplément salade verte : +2,50 €",
      plats: [
        { nom: "Omelette nature", prix: 4.00 },
        { nom: "Omelette lardons, oignon, emmental", prix: 6.00 },
        { nom: "Omelette jambon, emmental", prix: 6.00 }
      ]
    },
    {
      titre: "Plats",
      icone: "🥩",
      note: "Suppléments : sauce +2 € / garniture +2 €",
      plats: [
        { nom: "Plat du jour", description: "voir ardoise", prix: 14.50 },
        { nom: "Entrecôte de bœuf", description: "accompagnement du jour", prix: 19.00 },
        { nom: "Escalope de poulet à la plancha", description: "accompagnement du jour", prix: 14.00 },
        { nom: "Milanaise de poulet", description: "accompagnement du jour", prix: 15.00 },
        { nom: "Hamburger steak haché frais", description: "frites maison", prix: 12.00 },
        { nom: "Steak haché frais", description: "frites maison", prix: 12.00 }
      ]
    },
    {
      titre: "Desserts",
      icone: "🍰",
      plats: [
        { nom: "Brioche perdue", prix: 4.50 },
        { nom: "Café gourmand", prix: 4.50 },
        { nom: "Fondant au chocolat", prix: 4.50 },
        { nom: "Assiette de fromage", description: "chèvre, reblochon, roquefort", prix: 4.50 },
        { nom: "Dessert du jour maison", prix: 4.50 }
      ]
    },
    {
      titre: "Apéritifs",
      icone: "🍸",
      plats: [
        { nom: "Whisky 4 cl", prix: 4.50 },
        { nom: "Martini rouge 4 cl", prix: 3.00 },
        { nom: "Martini blanc 4 cl", prix: 3.00 },
        { nom: "Pastis, Ricard 2 cl", prix: 3.00 }
      ]
    },
    {
      titre: "Boissons",
      icone: "🥤",
      plats: [
        { nom: "Red Bull", prix: 3.00 },
        { nom: "Lambrusco (rouge ou rosé)", prix: 12.00 },
        { nom: "Vin rouge ou rosé (bouteille 75 cl)", prix: 12.00 },
        { nom: "Vin rouge au pichet", prix: { "1/4": 3.00, "1/2": 5.00 } },
        { nom: "Vin rosé au pichet", prix: { "1/4": 3.00, "1/2": 5.00 } },
        { nom: "Bière Heineken (boîte 25 cl)", prix: 2.50 },
        { nom: "Bière pression (bière artisanale belge) 25 cl", prix: 3.50 },
        { nom: "Soda, jus de fruits, eau gazeuse (boîte 33 cl)", prix: 2.00 },
        { nom: "Café", prix: 1.50 },
        { nom: "Verre de vin", prix: 2.00 }
      ]
    }
  ]
};
