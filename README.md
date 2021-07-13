# e-brairie
This a library application which allows users to borrow books and administrators to manage members' accounts.

## How to run the project ?
Run the commands : 
`npm install` --> to install the packages mentioned in the package.json
`npm run watch` --> for typescript to update in real time the dist folder
`npm run dev` --> to start nodemon (a tool that helps develop node.js based applications by automatically restarting the node application when file changes in the directory are detected)
`npm run build` --> to build the dist folder

## Database
1/Create .env which contains : 

    API_BASE_URL = /api/v1/
    NODE_ENV = development
    DB_DIALECT = mysql
    DB_DATABASE = e_brairie
    DB_USERNAME = <username>
    DB_PASSWORD = <password>
    DB_HOST = localhost
    DB_PORT = 3306

2/ Start your mysql service and run the command : 
    `create DATABASE e_brairie;`

## Dependencies
