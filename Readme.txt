#BEGIN IN CYPRESS#

Follow these steps:

1 - Create a folder named with the name of project you will test.
2 - Open this folder in VSCodeStudio
3 - Open a terminal and type this command "npm init -y" (This will create the archieve packege.json)
4 - Now run the second command "npm install cypress --save --dev" 
5 - When the cypress is already installed, run this command "npx cypress open" (This will run cypress for the first time and create the structure of folders, that its fundamental for the project)
6 - Now its time to type our tests inside the folder "e2e", here we will create a archieve that the extention its .cy.js
7 - When all cases tests are created, to run the tests type this command "npx cypress run".
