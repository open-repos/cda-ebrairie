# e-brairie
This a library application which allows users to borrow books and administrators to manage members' accounts.

## How to run the project ?
Run the commands : 

`npm install` --> to install the packages mentioned in the package.json

`npm run watch` --> for typescript to update in real time the dist folder

`npm run dev` --> to start nodemon (a tool that helps develop node.js based applications by automatically restarting the node application when file changes in the directory are detected)

`npm run build` --> to build the dist folder

## Database
1/ Don't forget to put your .env in your src folder

    API_BASE_URL 
    NODE_ENV 
    DB_DIALECT 
    DB_DATABASE 
    DB_USERNAME
    DB_PASSWORD
    DB_HOST 
    DB_PORT
    JWT_PASSPHRASE
    
2/ Start your mysql service and run the command : 
    `create DATABASE e_brairie;`

## Dependencies
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Node.js_logo.svg/1280px-Node.js_logo.svg.png"  width="100" height="50">

<img src="https://blog.back4app.com/wp-content/uploads/2021/01/expressjs.png"  width="100" height="50">

<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Typescript_logo_2020.svg/1200px-Typescript_logo_2020.svg.png"  width="50" height="50">

<img src="https://upload.wikimedia.org/wikipedia/fr/thumb/6/62/MySQL.svg/1200px-MySQL.svg.png"  width="100" height="50">

<img src="https://miro.medium.com/max/739/1*H-mbMzd_8HgblPZb_KlPvw.png"  width="100" height="50">

<img src="https://user-images.githubusercontent.com/13700/35731649-652807e8-080e-11e8-88fd-1b2f6d553b2d.png"  width="50" height="50">

<img src="https://i1.wp.com/blog.fossasia.org/wp-content/uploads/2017/07/pic_logo.png?fit=500%2C500&ssl=1"  width="50" height="50">

NodeJs

Express

TypeScript

TypeOrm

Mysql

Nodemon

Class-Validator

Argon 2

Json Web Token

Morgan

Dotenv


## Diagrams
Use Case diagram
![sequence diagram](cas_utilisation_e-brairie.png)

Sequence diagram: Borrowing a ressource
![sequence diagram](sequence-ebrairie.png)

Class diagram
![class diagram](diagramme_classes_e-brairie.png)

