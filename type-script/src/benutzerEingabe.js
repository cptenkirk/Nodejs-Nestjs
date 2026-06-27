/* 

Die Module importieren, hier wird das Node.js Modul geladen "readline" 

In Node.js ist process " from 'process' " ein globales Objekt, das Informationen über das aktuell laufende Programm und dessen Umgebung enthält.

Es ist die Brücke zwischen JavaScript-Code und dem Betriebssystem

*/

import readline from 'readline/promises' // /promises ermöglicht die asynchronen Befehle(z.B. await).

import { stdin as input /* Eingabekanal(Tastatur) */, stdout as output/* Standard-Ausgabekanal(Terminal) */ } from 'process';


/* Das Interface, Steuerung der gesamten Lese- und Schreibprozess im Terminal*/

const rl /* eine Verbindung erstellen Tastatur/Terminal */ = readline.createInterface({ input, output });


/* Text abfragen und einlesen */

const name /* name Speichern */ = await /* Code pausieren bis Benutzereingabe */ rl.question('wie heißt du? ');

/* Bildschirmausgabe */

console.log(`Hallo ${name}, wenn du das hier im Terminal ließt, dann ist alles Super!`);

/* Programm beenden */

rl.close(); // Schließt die Verbindung zur Tastatur und zum Bildschirm.

// Warum wichtig: Wenn diese Zeile weglassen wird, bleibt das Terminal im "Wartemodus" und das Node.js-Programm beendet sich nie von alleine.


/* Die schnelle Variante, der prompt-sync!

1. einmalig im Terminal des Projekts eingeben : 

    "npm install prompt-sync"

2. (für TypeScript) Damit TypeScript die Node.js-Befehle versteht, musst du die sogenannten "Typdefinitionen" installieren:

    npm install --save-dev @types/node

3. Der Code kann dann kleiner geschrieben werden

const prompt = require('prompt-sync')();

const alter = prompt('wie heißt du? ');

console.log(`Hallo ${name}, wenn du das hier im Terminal ließt, dann ist alles Super!`);


****** Was ist der Unterschied? ******

In JavaScript: 

Du tippst den Code ein. Wenn du dich bei rl.qustion() (Tippfehler) vertippst, merkst du es erst, wenn das Programm abstürzt.

In TypeScript: 

Dank @types/node weiß VS Code sofort, welche Befehle rl hat. Tippst du rl., schlägt dir VS Code sofort .question() oder .close() vor. 
Vertippst du dich, wird es sofort rot unterstrichen.


*/