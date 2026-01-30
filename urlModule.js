import path from 'path'
import url from 'url'
const googleUrl='https://www.google.com/search?q=hello+world'
const googleUrlObj=new URL(googleUrl)
// console.log(googleUrlObj)
// console.log(url.format(googleUrlObj))
// console.log(import.meta.url)
// console.log(url.fileURLToPath(import.meta.url))
const params=new URLSearchParams(googleUrlObj.searchParams)
console.log(googleUrlObj.searchParams.get('q'))
console.log(params.get('q'))
params.append('limit','10')
params.delete('limit')
console.log(params)


const __filepath=url.fileURLToPath(import.meta.url)
console.log(__filepath)
const __dirname=path.dirname(__filepath)
console.log(__dirname)

console.log(path.join('c','users','desktop','/about.html'))
console.log(path.resolve('c','users','desktop','/about.html'))