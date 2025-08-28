 const { error } = require('console')
const { writeFileSync, mkdirSync} = require ('fs')

 require ('dotenv').config()

 const targerPath = './src/environments/environments.ts'
 const targerPathDev = './src/environments/environments.development.ts'

 const mapbox_key=process.env['MAPBOX_KEY']

 if(!mapbox_key){
    throw new error('MAPBOX_KEY is not set')
 }

 const envFileContent = `
 export const environment = {
    mapbox_key:'${mapbox_key}'
};

 `
 mkdirSync('./src/environments',{recursive:true})
 writeFileSync(targerPath,envFileContent)
 writeFileSync(targerPathDev,envFileContent)