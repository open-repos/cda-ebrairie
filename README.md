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
