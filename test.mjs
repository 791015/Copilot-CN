import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'

const script = fs.readFileSync(new URL('./src/zh.js', import.meta.url), 'utf8')
const window = {}
const context = {
  window, top: window, location: {origin:'https://example.com'},
  document:{documentElement:{}},
  MutationObserver:class {
    constructor(callback) { this.callback = callback }
    observe() {}
  }
}
assert.equal(vm.runInNewContext(script,context),undefined)
context.location.origin = 'http://tauri.localhost'
const count = vm.runInNewContext(script,context)
assert.ok(count >= 864)
function label(data,code=false) {
  const target = {data,parentElement:{matches:()=>false,closest:s=>code && s.includes('pre,code')}}
  window.__zhObserver.callback([{type:'characterData',target}])
  return target.data
}
assert.equal(label('Settings'),'设置')
assert.equal(label('New'),'新建')
assert.equal(label('Settings',true),'Settings')
assert.equal(label('3m ago'),'3 分钟前')
assert.equal(label('custom-user-input'),'custom-user-input')
console.log(count, 'translations. UI label tests passed.')
