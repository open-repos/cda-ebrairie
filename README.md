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


**NodeJs :** an open-source, cross-platform, back-end JavaScript runtime environment

**Express :** a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications

**TypeScript :** an open-source language which builds on JavaScript, one of the world’s most used tools, by adding static type definitions

**TypeOrm :** an ORM that can run in NodeJS. Its goal is to always support the latest JavaScript features and provide additional features that help you to develop any kind of application that uses databases - from small applications with a few tables to large scale enterprise applications with multiple databases.

**Mysql :** an open-source relational database management system (RDBMS)

**Nodemon :** a tool that helps develop node.js based applications by automatically restarting the node application when file changes in the directory are detected

**Class-Validator :** allows use of decorator and non-decorator based validation. Internally uses validator.js to perform validation. Class-validator works on both browser and node.js platforms.

**Argon 2 :** a function to hash password

**Json Web Token :** is a proposed Internet standard. We used a jwt to authenticate the user. 

**Morgan :** HTTP request logger middleware for node.js

**Dotenv :** a module that loads environment variables from a .env file into process.env, we used it to store confidential variables


## Diagrams
Use Case diagram
![sequence diagram](cas_utilisation_e-brairie.png)

Sequence diagram: Borrowing a ressource
![sequence diagram](sequence-ebrairie.png)

Class diagram
![class diagram](diagramme_classes_e-brairie.png)

