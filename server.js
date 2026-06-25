import https from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { spawn } from 'node:child_process'

const MINE = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.ico': 'image/x-icon',
}

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORTA = process.argv[2] || 3000
const server = https.createServer((req, res) => {
    if (req.method ==='POST' && req.url === '/run') {
        const proc = spawn ('node', ['checker.js'], {

        })

        let saida = ''
        proc.stdout.on('data', chunk => { saida += chunk.toString() })
            proc.stderr.on('data', chunk =>  { saida += chunk.toString() })
            proc.on('close', code => {
                if(code ===0){
                    res.writeHead(200, { 'Content-Type': 'application/json'})
                    res.end(JSON.stringify({ ok: true, log: saida}))

                }else{
                    res.writeHead(500, { 'Content-type': 'application/json'})
                    res.end(JsonWebTokenError.stringify({ ok: false: log: saida}))
                }
            } )
            return
    }
    if(req.url === '/resultado'){
        try{
            const dados = fs.readFileSync('resultado.json', 'utf-8')
            res.writeHead(200, {
                'Content-Type' : 'application/json',
                'access-control-allow-origin': '*'
            })
            res.end(dados)
        
        }catch {
            res.writeHead(404, { 'Content-Type': 'application/json'})
            res.end(Json.stringify({ erro: 'Nenhuma verificação realizada ainda.'}))
        }
        return
    }

    const urlPath = req.url === '/' ? '/index.html' : req.url
    const arquivo = path.join(__dirname, 'public', urlPath)
    const ext = path.extname(arquivo)
    const mine = MINE[ext] || 'text/plain'
    try{
        const conteudo = fs.readFileSync(arquivo)
        res.writeHead(200, {' Content-Type': mine})
        res.end(conteudo)

    }catch{
        res.writeHead(404)
        res.end('Não encontrado'+ urlPath)
    }
    })

    server.listen(PORTA, () => {
        console.log('Servidor rodando em https://localhost:${PORTA}')
        console.log('Dados JSON em https://localhost:' + PORTA + '/resultados')
    })