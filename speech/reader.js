// Dedicated local worker. Only model resources are fetched. No text leaves the device.
importScripts('ort.wasm.min.js','piper_phonemize.js');
ort.env.wasm.numThreads=1;
ort.env.wasm.wasmPaths=location.origin+'/speech/';
const models={vi:'vi_VN-vais1000-medium',en:'en_US-lessac-medium'};
let engine, session, current, ids;
async function read({lang,text,id}){
  if(!engine) engine=await createPiperPhonemize({
    locateFile:file=>location.origin+'/speech/'+file,
    print:line=>{ids=JSON.parse(line).phoneme_ids},
    printErr:line=>console.warn(line)
  });
  if(!models[lang]) throw Error('language');
  if(current!==lang){
    if(session) await session.release();
    session=null; current=null;
    session=await ort.InferenceSession.create('/speech/'+models[lang]+'.onnx',{executionProviders:['wasm']});
    current=lang;
  }
  ids=null;
  engine.callMain(['-l',lang==='vi'?'vi':'en-us','--input',JSON.stringify([{text}]),'--espeak_data','/espeak-ng-data']);
  if(!ids?.length) throw Error('empty input');
  const {output}=await session.run({
    input:new ort.Tensor('int64',BigInt64Array.from(ids,BigInt),[1,ids.length]),
    input_lengths:new ort.Tensor('int64',BigInt64Array.of(BigInt(ids.length)),[1]),
    scales:new ort.Tensor('float32',Float32Array.of(.5,lang==="vi" ? (text.trim().split(/\s+/).length <= 2 ? 1.75 : 1.3) : 1.18,.28),[3])
  });
  const pcm=output.data.slice();
  if(!pcm.length || !pcm.every(Number.isFinite)) throw Error('invalid audio');
  postMessage({id,pcm},[pcm.buffer]);
}
let queue=Promise.resolve();
onmessage=e=>{queue=queue.then(()=>read(e.data)).catch(error=>postMessage({id:e.data.id,error:String(error)}))};
