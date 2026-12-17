'use strict';

const affichage = document.querySelector('#affichage');
const expression = document.querySelector('#expression');
const clavier = document.querySelector('#clavier');

const symboles = new Map([
  ['+', '+'],
  ['-', '−'],
  ['*', '×'],
  ['/', '÷']
]);

const raccourcis = new Map([
  ['enter', '='],
  ['escape', 'C'],
  ['c', 'C'],
  [',', '.'],
  ['backspace', 'Retour']
]);

let saisie = '';
let resultat = null;
let operateurEnAttente = null;
let messageErreur = '';
let expressionValidee = '';

function reinitialiser() {
  saisie = '';
  resultat = null;
  operateurEnAttente = null;
  messageErreur = '';
  expressionValidee = '';
}

function afficher() {
  let texte = saisie || '0';

  if (saisie === '' && resultat !== null) {
    // Arrondir uniquement l’affichage et retirer les zéros superflus.
    texte = String(Number(resultat.toPrecision(15)));
  }

  affichage.textContent = messageErreur || texte.replace('.', ',');
  affichage.toggleAttribute('data-erreur', Boolean(messageErreur));
  const operateur = symboles.get(operateurEnAttente);
  expression.textContent = operateur
    ? `${expressionValidee} ${operateur}${saisie ? ' ' + saisie.replace('.', ',') : ''}`
    : expressionValidee;
}

function saisirNombre(touche) {
  // Après un résultat ou une erreur, un chiffre démarre un nouveau calcul.
  if (messageErreur || (resultat !== null && operateurEnAttente === null)) {
    reinitialiser();
  }

  if (touche === '.') {
    if (!saisie.includes('.')) {
      saisie = (saisie || '0') + '.';
    }
    return;
  }

  saisie = saisie === '0' ? touche : saisie + touche;
}

function appliquerOperation(gauche, operateur, droite) {
  switch (operateur) {
    case '+':
      return gauche + droite;
    case '-':
      return gauche - droite;
    case '*':
      return gauche * droite;
    case '/':
      return gauche / droite;
  }
}

function afficherErreur(message) {
  const calcul = expressionValidee;
  reinitialiser();
  expressionValidee = calcul;
  messageErreur = message;
}

function validerSaisie() {
  if (saisie === '') {
    return true;
  }

  const nombre = Number(saisie);

  if (!Number.isFinite(nombre)) {
    afficherErreur('Nombre hors limites');
    return false;
  }

  if (operateurEnAttente === '/' && nombre === 0) {
    afficherErreur('Division par zéro');
    return false;
  }

  const nouveauResultat = operateurEnAttente === null
    ? nombre
    : appliquerOperation(resultat, operateurEnAttente, nombre);

  if (!Number.isFinite(nouveauResultat)) {
    afficherErreur('Résultat hors limites');
    return false;
  }

  resultat = nouveauResultat;
  saisie = '';
  return true;
}

function choisirOperateur(operateur) {
  if (messageErreur) {
    return;
  }

  const operateurPrecedent = operateurEnAttente;
  if (saisie !== '') {
    ajouterNombreALExpression();
    if (!validerSaisie()) {
      return;
    }
  } else if (operateurPrecedent === null) {
    expressionValidee = affichage.textContent;
  }

  // Deux opérateurs successifs remplacent simplement l’opérateur en attente.
  if (resultat === null) {
    resultat = 0;
  }

  operateurEnAttente = operateur;
}

// Conserver les nombres saisis pour afficher l’enchaînement complet.
function ajouterNombreALExpression() {
  const nombre = saisie.replace('.', ',');
  const operateur = symboles.get(operateurEnAttente);
  expressionValidee = operateur
    ? `${expressionValidee} ${operateur} ${nombre}`
    : nombre;
}

function calculerResultat() {
  // Garder l’opération en attente tant que le second nombre manque.
  if (messageErreur || saisie === '') {
    return;
  }

  ajouterNombreALExpression();
  expressionValidee += ' =';
  if (validerSaisie()) {
    operateurEnAttente = null;
  }
}

function traiterTouche(touche) {
  if (/^\d$/.test(touche) || touche === '.') {
    saisirNombre(touche);
  } else if (symboles.has(touche)) {
    choisirOperateur(touche);
  } else if (touche === '=') {
    calculerResultat();
  } else if (touche === 'C') {
    reinitialiser();
  } else if (touche === 'Retour') {
    if (messageErreur) {
      reinitialiser();
    } else {
      saisie = saisie.slice(0, -1);
    }
  }

  afficher();
}

// Le clic et le clavier passent par le même gestionnaire.
clavier.addEventListener('click', (evenement) => {
  const bouton = evenement.target.closest('button[data-touche]');
  if (bouton) {
    traiterTouche(bouton.dataset.touche);
  }
});

document.addEventListener('keydown', (evenement) => {
  if (evenement.ctrlKey || evenement.metaKey || evenement.altKey) {
    return;
  }

  const touche = raccourcis.get(evenement.key.toLowerCase()) ?? evenement.key;
  if (/^\d$/.test(touche) || symboles.has(touche) ||
      ['.', '=', 'C', 'Retour'].includes(touche)) {
    evenement.preventDefault();
    traiterTouche(touche);
  }
});
