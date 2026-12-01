/* reflet：顔認識専用の作業スレッド。画面の描画とは別に動くので、カメラ映像がカクつかない */
const MP='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const MODEL='https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
const IDX=[10,152,234,454,33,263,1];   /* 使う特徴点：額・あご・顔の左右・両目・鼻 */
let lm=null;
async function init(){
  self.module={exports:{}};self.exports=self.module.exports;
  importScripts(MP+'/vision_bundle.cjs');
  const {FaceLandmarker,FilesetResolver}=self.module.exports;
  const fs=await FilesetResolver.forVisionTasks(MP+'/wasm');
  const opt=d=>({baseOptions:{modelAssetPath:MODEL,delegate:d},runningMode:'VIDEO',numFaces:3,minFaceDetectionConfidence:.5,minFacePresenceConfidence:.5,minTrackingConfidence:.5});
  try{lm=await FaceLandmarker.createFromOptions(fs,opt('GPU'))}catch(e){lm=await FaceLandmarker.createFromOptions(fs,opt('CPU'))}
  try{const c=new OffscreenCanvas(64,64);c.getContext('2d').fillRect(0,0,64,64);lm.detectForVideo(c,performance.now())}catch(e){}
  postMessage({type:'ready'})}
onmessage=e=>{const m=e.data;
  if(m.type==='init'){init().catch(err=>postMessage({type:'error',msg:String(err&&err.message||err)}));return}
  if(m.type==='frame'){let faces=[],cost=0;
    if(lm){const t0=performance.now();try{const r=lm.detectForVideo(m.bmp,performance.now());faces=(r.faceLandmarks||[]).map(l=>IDX.map(i=>[l[i].x,l[i].y]))}catch(err){}cost=performance.now()-t0}
    try{m.bmp.close()}catch(_){}
    postMessage({type:'faces',faces,cost})}};
