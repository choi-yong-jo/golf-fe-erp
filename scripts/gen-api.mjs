// golf-be-erp 의 OpenAPI 문서를 받아
//   src/api/openapi.json  : 화면이 폼 필드를 만들 때 쓰는 스키마(components.schemas 만)
//   src/api/schema.d.ts   : TypeScript 타입
// 을 다시 만든다. 사용: npm run gen:api [-- http://host:8081/v3/api-docs]
import { writeFileSync } from 'node:fs'
import openapiTS, { astToString } from 'openapi-typescript'

const url = process.argv[2] || process.env.API_DOCS_URL || 'http://localhost:8081/v3/api-docs'
const res = await fetch(url)
if (!res.ok) throw new Error(`${url} -> ${res.status}`)
const doc = await res.json()
writeFileSync('src/api/openapi.json', JSON.stringify({ schemas: doc.components.schemas }, null, 1) + '\n')
const ast = await openapiTS(doc)
writeFileSync('src/api/schema.d.ts', '/* eslint-disable */\n// npm run gen:api 로 생성한다. 직접 고치지 않는다.\n' + astToString(ast))
console.log('generated from', url)
